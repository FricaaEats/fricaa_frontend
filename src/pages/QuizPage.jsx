import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { EmailGate } from "../components/quiz/EmailGate.jsx";
import { QuestionCard } from "../components/quiz/QuestionCard.jsx";
import { ResultScreen } from "../components/quiz/ResultScreen.jsx";
import { quizCall, quizStorage } from "../lib/quizApi.js";

// Storage side effects for any server state. Runs for every response, so a
// prize is kept even if the tab closes before "See my result" is clicked.
function persistAttempt(special, resp) {
  if (!resp?.attemptToken) return;
  if (!resp.finished) {
    quizStorage.setSessionToken(special, resp.attemptToken);
    return;
  }
  // Finished: a discount code is shown once only, so the resume token is dropped.
  quizStorage.clearSessionToken(special);
  const r = resp.result;
  if (r?.type === "free_meal" && !r.claimed) {
    quizStorage.setPrizeToken(special, resp.attemptToken);
  } else {
    quizStorage.clearPrizeToken(special);
  }
}

// Page state: loading → email → question → result (error is a dead end with retry).
export function QuizPage({ special = false }) {
  const [view, setView] = useState({ kind: "loading" });
  const [reloadKey, setReloadKey] = useState(0);

  function persist(resp) {
    persistAttempt(special, resp);
  }

  function show(resp) {
    persist(resp);
    setView(resp.finished ? { kind: "result", data: resp } : { kind: "question", data: resp });
  }

  function lost() {
    quizStorage.clearAll(special);
    setView({ kind: "email" });
  }

  // Resume on mount (and when switching between /quiz and /special-quiz).
  useEffect(() => {
    let cancelled = false;

    async function resume() {
      setView({ kind: "loading" });
      const token = quizStorage.getSessionToken(special) ?? quizStorage.getPrizeToken(special);
      if (!token) {
        setView({ kind: "email" });
        return;
      }

      // next = resume: an unanswered question comes back with its time left,
      // an answered one moves on, a finished attempt shows its result.
      const { data, error } = await quizCall("next", { attemptToken: token });
      if (cancelled) return;

      if (error === "attempt_not_found") {
        quizStorage.clearAll(special);
        setView({ kind: "email" });
        return;
      }
      if (error) {
        setView({ kind: "error" });
        return;
      }

      persistAttempt(special, data);
      setView(data.finished ? { kind: "result", data } : { kind: "question", data });
    }

    resume();
    return () => {
      cancelled = true;
    };
  }, [special, reloadKey]);

  let body;
  if (view.kind === "loading") {
    body = (
      <div className="flex items-center justify-center gap-2 py-10 text-sm font-body text-midnight/60">
        <Loader2 size={18} className="animate-spin" aria-hidden="true" />
        Loading…
      </div>
    );
  } else if (view.kind === "email") {
    body = <EmailGate special={special} onStarted={show} />;
  } else if (view.kind === "question") {
    body = (
      <QuestionCard
        key={view.data.question.index}
        data={view.data}
        onPersist={persist}
        onServerState={show}
        onLost={lost}
      />
    );
  } else if (view.kind === "result") {
    body = <ResultScreen data={view.data} special={special} />;
  } else {
    body = (
      <div className="flex flex-col items-start gap-4">
        <p className="font-body text-midnight/80">We could not load your quiz. Please try again.</p>
        <button type="button" onClick={() => setReloadKey((k) => k + 1)} className="btn btn-ghost-green">
          Try again
        </button>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-cream px-5 py-12 md:px-20">
      <div className="mx-auto max-w-xl rounded-2xl bg-white p-6 shadow-sm">{body}</div>
    </main>
  );
}
