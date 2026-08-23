// Public, unauthenticated function — a customer requesting a refund isn't
// logged in, so this has no auth check, no Supabase client, and no
// database write. It only sends one email to Dex; he reviews and actions
// each request manually (same "flag it, don't automate it" approach as
// the deferred issue-refund/Stripe integration noted in the admin setup).

const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY")!;
const DEX_EMAIL = "hello@fricaafoods.ca";

Deno.serve(async (req) => {
  // ── CORS preflight ────────────────────────────────────────────────────
  if (req.method === "OPTIONS") {
    return new Response(null, {
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
        "Access-Control-Allow-Methods": "POST, OPTIONS",
      },
    });
  }

  try {
    const { orderId, fullName, email, reason } = await req.json();

    // ── Basic validation ────────────────────────────────────────────────
    // Not exhaustive — just enough to stop an obviously empty submission
    // from generating a blank email to Dex.
    if (!fullName?.trim() || !email?.trim() || !reason?.trim()) {
      return new Response(
        JSON.stringify({ error: "Missing required fields" }),
        {
          status: 400,
          headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" },
        }
      );
    }

    const safeOrderId = orderId?.trim() || "Not provided";

    const html = `
      <h2 style="color:#1A6B2F">New refund request</h2>
      <p><strong>Order ID:</strong> ${safeOrderId}</p>
      <p><strong>Customer name:</strong> ${fullName}</p>
      <p><strong>Customer email:</strong> ${email}</p>
      <p><strong>Reason:</strong></p>
      <p style="white-space: pre-wrap;">${reason}</p>
      <br/>
      <p style="color:#888">Submitted via the Fricaa Foods refund request form.</p>
    `;

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "Fricaa Foods <hello@fricaafoods.ca>",
        to: DEX_EMAIL,
        reply_to: email,
        subject: `Refund request — Order ${safeOrderId}`,
        html,
      }),
    });

    if (!res.ok) {
      const body = await res.text();
      console.error(`Resend error (${res.status}):`, body);
      return new Response(JSON.stringify({ error: "Email failed" }), {
        status: 500,
        headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" },
      });
    }

    return new Response(JSON.stringify({ sent: true }), {
      headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" },
    });
  } catch (err) {
    console.error("send-refund-request error:", err);
    return new Response(JSON.stringify({ error: "Request failed" }), {
      status: 500,
      headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" },
    });
  }
});
