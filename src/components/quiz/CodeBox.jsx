import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { AlertTriangle } from "lucide-react";

function formatExpiry(iso) {
  if (!iso) return null;
  return new Date(iso).toLocaleDateString("en-CA", {
    timeZone: "America/Vancouver",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function CodeBox({ code, percentOff, expiresAt, email }) {
  const [copied, setCopied] = useState(false);
  const [manualCopy, setManualCopy] = useState(false);
  const codeRef = useRef(null);
  const timerRef = useRef(null);
  const expiry = formatExpiry(expiresAt);

  // The code is shown only once and never emailed, so warn before the tab closes.
  useEffect(() => {
    function onBeforeUnload(e) {
      e.preventDefault();
      e.returnValue = "";
    }
    window.addEventListener("beforeunload", onBeforeUnload);
    return () => {
      window.removeEventListener("beforeunload", onBeforeUnload);
      clearTimeout(timerRef.current);
    };
  }, []);

  function selectCode() {
    const node = codeRef.current;
    if (!node) return;
    const range = document.createRange();
    range.selectNodeContents(node);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
  }

  async function copy() {
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard API unavailable");
      await navigator.clipboard.writeText(code);
      setManualCopy(false);
      setCopied(true);
      clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      // Older browsers, or a non-HTTPS page: highlight the code for a manual copy.
      selectCode();
      setManualCopy(true);
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-3 rounded-xl border-2 border-forest bg-forest/5 p-4 sm:flex-row sm:items-center sm:justify-between">
        <p
          ref={codeRef}
          onClick={copy}
          className="cursor-pointer select-all break-all font-mono text-2xl font-semibold tracking-wider text-midnight"
        >
          {code}
        </p>
        <button type="button" onClick={copy} className="btn btn-ghost-green shrink-0">
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>

      {manualCopy && (
        <p className="text-sm font-body text-midnight/70">Press Ctrl/Cmd+C to copy the code.</p>
      )}

      <p className="text-sm font-body text-midnight/80">
        <span className="font-medium">{percentOff}% off</span> the food on your next order.
        {expiry && <> Valid until {expiry}.</>} One use. It only works when you check out with{" "}
        <span className="font-medium">{email}</span>.
      </p>

      <div className="flex items-start gap-3 rounded-lg bg-gold/20 p-4 text-sm font-body text-midnight">
        <AlertTriangle size={18} className="mt-0.5 shrink-0 text-forest" aria-hidden="true" />
        <p>
          <span className="font-medium">Copy this code now.</span> This is the only time you will
          see it. We do not email it.
        </p>
      </div>

      <Link to="/menu" className="btn btn-primary w-full py-3 text-base">
        Order now
      </Link>
    </div>
  );
}
