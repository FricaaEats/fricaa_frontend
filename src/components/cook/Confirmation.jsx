import { Link } from "react-router";
import { CheckCircle } from "lucide-react";

export function Confirmation({ firstName }) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-cream px-5 py-20">
      <div className="flex w-full max-w-[500px] flex-col items-center gap-5 rounded-2xl bg-white p-10 text-center shadow-sm">
        <CheckCircle size={56} className="text-forest" />
        <h2 className="text-2xl font-medium text-midnight">
          Application submitted!
        </h2>
        <p className="text-sm leading-relaxed font-body text-midnight/65">
          Thanks {firstName || "there"}! We've received your application and will
          be in touch within 3–5 business days. Welcome to the Fricaa Foods
          family.
        </p>
        <Link to="/" className="btn btn-primary">
          Back to home
        </Link>
      </div>
    </main>
  );
}
