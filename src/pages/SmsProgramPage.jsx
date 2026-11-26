import { Link } from "react-router";
import { SmsConsentCheckbox } from "../components/SmsConsentCheckbox.jsx";
import { SUPPORT_EMAIL } from "../lib/smsConsent.js";

// Public, always-loading page for the Telnyx reviewer. No cart, login or
// business-hours check, so it renders the opt-in and sample messages every time.
const SAMPLE_MESSAGES = [
  {
    text: "Fricaa Foods: We got your order and are processing it. Total $24.50. We will text you when it is out for delivery. Reply STOP to opt out.",
    note: null,
  },
  {
    text: "Fricaa Foods: Your order is out for delivery!",
    note: null,
  },
  {
    text: "Fricaa Foods: Your order should be at your door in under 45 minutes. If not, you get 30% off your next order.",
    note: null,
  },
  {
    text: "Fricaa Foods: Sorry we ran late! Use code LATE-AB12CD34 for 30% off your next order. Valid until Dec 7.",
    note: "(only if a delivery is late)",
  },
];

export function SmsProgramPage() {
  return (
    <main className="min-h-screen bg-cream px-5 py-12 md:px-20">
      <div className="mx-auto max-w-2xl space-y-8">
        <h1 className="text-4xl font-heading font-medium text-midnight">
          Fricaa Foods text message updates
        </h1>

        <section className="space-y-3">
          <h2 className="text-2xl font-heading font-medium text-midnight">How customers sign up</h2>
          <div className="rounded-2xl bg-white p-6 shadow-sm space-y-4">
            <label className="flex flex-col gap-1 text-sm font-body text-midnight/80">
              Mobile number (for text updates)
              <input
                type="tel"
                disabled
                placeholder="(250) 555-0123"
                className="rounded-lg border border-midnight/20 bg-cream px-3 py-2"
              />
            </label>
            <SmsConsentCheckbox preview checked={false} />
          </div>
          <p className="text-sm text-midnight/70">
            This is the optional checkbox on our checkout page (fricaafoods.ca/checkout). It is
            unchecked by default, separate from our terms checkboxes, and not required to place an
            order. Only customers who tick it receive texts.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-heading font-medium text-midnight">What we send</h2>
          <div className="space-y-4">
            {SAMPLE_MESSAGES.map((m) => (
              <div key={m.text} className="space-y-1">
                <div className="max-w-[85%] rounded-2xl rounded-bl-sm bg-forest px-4 py-3 text-sm font-body text-white">
                  {m.text}
                </div>
                {m.note && <p className="text-xs text-midnight/60 pl-1">{m.note}</p>}
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-3 text-midnight/80 font-body text-sm">
          <h2 className="text-2xl font-heading font-medium text-midnight">Details</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>Message frequency varies by order (usually 3 per order).</li>
            <li>Message and data rates may apply.</li>
            <li>Reply STOP to opt out, START to resubscribe, or HELP for help.</li>
            <li>
              Support: <a href={`mailto:${SUPPORT_EMAIL}`} className="text-forest hover:underline">{SUPPORT_EMAIL}</a>
            </li>
            <li>We send no marketing texts.</li>
            <li>Mobile numbers and SMS consent are never shared for marketing.</li>
          </ul>
        </section>

        <section className="flex flex-wrap gap-4 text-sm font-body">
          <Link to="/terms-of-service" className="text-forest hover:underline">Terms of Service</Link>
          <Link to="/privacy-policy" className="text-forest hover:underline">Privacy Policy</Link>
        </section>
      </div>
    </main>
  );
}
