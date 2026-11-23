import { useEffect, useRef, useState } from "react";
import { Field } from "../cook/Field.jsx";
import { quizCall } from "../../lib/quizApi.js";
import { mountTurnstile } from "../../lib/turnstile.js";
import { validateEmail } from "../../lib/validators.js";

export function EmailGate({ special, onStarted }) {
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState(null);
  const [formError, setFormError] = useState(null);
  const [captchaToken, setCaptchaToken] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const captchaRef = useRef(null);
  const widgetRef = useRef(null);

  useEffect(() => {
    if (!captchaRef.current) return;
    const widget = mountTurnstile(captchaRef.current, { onChange: setCaptchaToken });
    widgetRef.current = widget;
    return () => {
      widget.destroy();
      widgetRef.current = null;
    };
  }, []);

  async function handleStart(e) {
    e.preventDefault();
    if (submitting) return;

    const invalid = validateEmail(email);
    setEmailError(invalid);
    setFormError(null);
    if (invalid) return;

    if (!captchaToken) {
      setFormError("Please complete the verification check.");
      return;
    }

    setSubmitting(true);
    const { data, error } = await quizCall("start", {
      email: email.trim(),
      special,
      captchaToken,
    });

    if (error) {
      // Tokens are single-use, and the server consumes this one on every call.
      widgetRef.current?.reset();
      setSubmitting(false);
      if (error === "email_used") {
        setEmailError("This email has already been used for a Fricaa quiz. Each email gets one try.");
      } else if (error === "invalid_email") {
        setEmailError("Enter a valid email address.");
      } else if (error === "captcha_failed") {
        setFormError("The verification check did not pass. Please try again.");
      } else {
        setFormError("Something went wrong. Please try again.");
      }
      return;
    }

    onStarted(data);
  }

  const title = special ? "Special Quiz" : "Fricaa Quiz";

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-medium text-forest">{title}</h1>
      </div>

      <form onSubmit={handleStart} noValidate className="flex flex-col gap-4">
        <p className="text-base font-medium text-midnight">
          Have you played these games before? Enter your email and we will check
        </p>
        <Field label="Email" htmlFor="quiz-email" error={emailError}>
          <input
            id="quiz-email"
            type="email"
            autoComplete="email"
            className="field-input"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setEmailError(null);
            }}
            placeholder="ada@example.com"
          />
        </Field>

        <div ref={captchaRef} />

        {formError && <p role="alert" className="text-sm font-body text-red-600">{formError}</p>}

        <button
          type="submit"
          disabled={submitting || !captchaToken}
          className="btn btn-primary w-full py-3 text-base"
        >
          {submitting ? "Checking…" : "Start the quiz"}
        </button>
      </form>

      <div className="rounded-lg border-l-4 border-gold bg-gold/10 p-4 text-sm font-body text-midnight/80">
        <p className="mb-2 font-medium">How it works</p>
        <ul className="flex list-disc flex-col gap-1 pl-5">
          <li>5 questions, 60 seconds each.</li>
          <li>Hints are free.</li>
          <li>One try per email.</li>
          <li>Once you start, the clock keeps running even if you leave the page.</li>
          <li>Prizes: 1 correct = 10% off, 2 = 20%, 3 = 40%, 4 = 60%, 5 = a free meal.</li>
        </ul>
      </div>
    </div>
  );
}
