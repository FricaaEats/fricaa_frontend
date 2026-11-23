// Thin wrapper around the Cloudflare Turnstile global, wired the same way as
// CheckoutPage.jsx. Tokens are single-use, so callers should reset after every
// failed submit.
const TURNSTILE_SITE_KEY =
  import.meta.env.VITE_TURNSTILE_SITE_KEY || "0x4AAAAAAD4AbuUKNNwGQ6gb";

// onChange receives the token, or null when it expires or errors.
// Returns { reset(), destroy() }.
export function mountTurnstile(container, { onChange }) {
  let widgetId = null;
  let cancelled = false;
  let retryTimer = null;

  function render() {
    if (cancelled) return;
    if (!window.turnstile) {
      // The script loads async; try again shortly.
      retryTimer = setTimeout(render, 200);
      return;
    }
    widgetId = window.turnstile.render(container, {
      sitekey: TURNSTILE_SITE_KEY,
      callback: (token) => onChange(token),
      "expired-callback": () => onChange(null),
      "error-callback": () => onChange(null),
    });
  }

  render();

  return {
    reset() {
      onChange(null);
      if (widgetId !== null && window.turnstile) window.turnstile.reset(widgetId);
    },
    destroy() {
      cancelled = true;
      clearTimeout(retryTimer);
      if (widgetId !== null && window.turnstile) {
        try {
          window.turnstile.remove(widgetId);
        } catch {
          // Widget already gone — nothing to clean up.
        }
      }
    },
  };
}
