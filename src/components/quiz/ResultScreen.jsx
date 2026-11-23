import { Link } from "react-router";
import { CodeBox } from "./CodeBox.jsx";
import { FreeMealClaim } from "./FreeMealClaim.jsx";

export function ResultScreen({ data, special }) {
  const { result, score, total, email, attemptToken } = data;

  if (result.type === "free_meal") {
    return (
      <div className="flex flex-col gap-6">
        <div>
          <h2 className="text-2xl font-medium text-forest">5 of 5! You've won a free meal.</h2>
        </div>
        {result.claimed ? (
          <p className="text-sm font-body text-midnight/80">Your free meal has already been claimed.</p>
        ) : (
          <FreeMealClaim
            attemptToken={attemptToken}
            claimToken={result.claimToken}
            email={email}
            special={special}
          />
        )}
      </div>
    );
  }

  if (result.type === "discount") {
    return (
      <div className="flex flex-col gap-6">
        <h2 className="text-2xl font-medium text-forest">You got {score} of {total}!</h2>
        <CodeBox
          code={result.code}
          percentOff={result.percentOff}
          expiresAt={result.expiresAt}
          email={email}
        />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <h2 className="text-2xl font-medium text-forest">You got {score} of {total}.</h2>
      <p className="font-body text-midnight/80">No prize this time, but thanks for playing!</p>
      <Link to="/menu" className="btn btn-ghost-green w-full py-3 text-base">
        Back to menu
      </Link>
    </div>
  );
}
