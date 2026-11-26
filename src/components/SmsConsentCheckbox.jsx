import { Link } from "react-router";
import { ExternalLink } from "lucide-react";
import { SMS_CONSENT_TEXT } from "../lib/smsConsent.js";

// Optional SMS opt-in. Unchecked by default and never required to submit.
// preview = true renders a disabled, display-only copy (used on /sms-program).
export function SmsConsentCheckbox({ checked, onChange, preview = false }) {
  return (
    <label className="flex items-start gap-2 text-sm font-body text-midnight/80">
      <input
        type="checkbox"
        checked={checked}
        onChange={preview ? undefined : onChange}
        disabled={preview}
        className="mt-0.5 accent-forest"
      />
      <span>
        {SMS_CONSENT_TEXT}{" "}
        <Link
          to="/terms-of-service"
          target="_blank"
          className="inline-flex items-center gap-1 text-forest hover:underline"
        >
          Terms
          <ExternalLink size={12} />
        </Link>
        {" "}and{" "}
        <Link
          to="/privacy-policy"
          target="_blank"
          className="inline-flex items-center gap-1 text-forest hover:underline"
        >
          Privacy
          <ExternalLink size={12} />
        </Link>
      </span>
    </label>
  );
}
