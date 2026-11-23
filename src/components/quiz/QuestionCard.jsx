import { useMemo, useRef, useState } from "react";
import { Check, Loader2, X } from "lucide-react";
import { shuffle } from "../../lib/shuffle.js";
import { quizCall } from "../../lib/quizApi.js";
import { HintBox } from "./HintBox.jsx";
import { TimerBar } from "./TimerBar.jsx";

const ERROR_TEXT = {
  server_error: "Something went wrong. Please try again.",
  network_error: "Connection problem. Please try again.",
};

// phase: open → submitting → answered → moving (Next pressed) → (parent swaps card)
export function QuestionCard({ data, onPersist, onServerState, onLost }) {
  const { attemptToken, question, total } = data;
  // Server already shuffles; shuffle again here so a reload always re-orders.
  const options = useMemo(() => shuffle(question.options), [question]);

  const [phase, setPhase] = useState("open");
  const [chosen, setChosen] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [score, setScore] = useState(data.score);
  const [finalResp, setFinalResp] = useState(null);
  const [error, setError] = useState(null);
  // Synchronous guard: a double click must not send two answers.
  const lockRef = useRef(false);

  function stop(code, backTo) {
    if (backTo === "open") {
      lockRef.current = false;
      setChosen(null);
    }
    setPhase(backTo);
    if (code === "attempt_not_found") {
      onLost();
      return;
    }
    setError(ERROR_TEXT[code] ?? ERROR_TEXT.server_error);
  }

  // optionId null = the timer ran out.
  async function submit(optionId) {
    if (lockRef.current) return;
    lockRef.current = true;
    setChosen(optionId);
    setPhase("submitting");
    setError(null);

    const { data: resp, error: err } = await quizCall("answer", {
      attemptToken,
      index: question.index,
      optionId,
    });

    if (err === "out_of_sequence") {
      // Answered already (second tab, or a double submit). Show what is current.
      const next = await quizCall("next", { attemptToken });
      if (next.error) return stop(next.error, "open");
      onServerState(next.data);
      return;
    }
    if (err) return stop(err, "open");

    onPersist(resp);
    setFeedback(resp.feedback);
    setScore(resp.score);
    setFinalResp(resp.finished ? resp : null);
    setPhase("answered");
  }

  async function goNext() {
    if (finalResp) {
      onServerState(finalResp);
      return;
    }
    setPhase("moving");
    const { data: resp, error: err } = await quizCall("next", { attemptToken });
    if (err) return stop(err, "answered");
    onServerState(resp);
  }

  const answered = phase === "answered" || phase === "moving";

  function optionClass(o) {
    if (phase === "open") {
      return "border-black/15 bg-white hover:border-forest hover:bg-forest/5";
    }
    if (phase === "submitting") {
      return o.id === chosen
        ? "border-forest bg-forest/10"
        : "border-black/10 bg-white opacity-50";
    }
    if (feedback && o.id === feedback.correctOptionId) {
      return "border-green-600 bg-green-50 text-green-900";
    }
    if (o.id === chosen) {
      return "border-red-500 bg-red-50 text-red-800";
    }
    return "border-black/10 bg-white opacity-50";
  }

  let verdict = null;
  if (answered && feedback) {
    if (feedback.correct) verdict = "Correct!";
    else if (chosen === null || feedback.timedOut) verdict = "Time's up";
    else verdict = "Not quite";
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between text-sm font-body text-midnight/60">
        <span>Question {question.index + 1} of {total}</span>
        <span>Score: {score} of {total}</span>
      </div>

      <TimerBar
        secondsLeft={question.secondsLeft}
        running={phase === "open"}
        onExpire={() => submit(null)}
      />

      <h2 className="text-xl font-medium leading-snug text-midnight">{question.text}</h2>

      <div className="flex flex-col gap-3">
        {options.map((o) => {
          const showCheck =
            (answered && feedback && o.id === feedback.correctOptionId) ||
            (answered && o.id === chosen && feedback?.correct);
          const showCross = answered && o.id === chosen && !feedback?.correct && o.id !== feedback?.correctOptionId;
          return (
            <button
              key={o.id}
              type="button"
              disabled={phase !== "open"}
              onClick={() => submit(o.id)}
              className={`flex min-h-14 w-full items-center justify-between gap-3 rounded-xl border-2 px-4 py-4 text-left text-base font-body transition-colors duration-150 disabled:cursor-default ${optionClass(o)}`}
            >
              <span>{o.text}</span>
              {phase === "submitting" && o.id === chosen && (
                <Loader2 size={18} className="shrink-0 animate-spin text-forest" aria-label="Sending answer" />
              )}
              {showCheck && <Check size={18} className="shrink-0 text-green-700" aria-hidden="true" />}
              {showCross && <X size={18} className="shrink-0 text-red-600" aria-hidden="true" />}
            </button>
          );
        })}
      </div>

      {phase === "open" && <HintBox hint={question.hint} />}

      {verdict && (
        <p
          role="status"
          className={`text-lg font-medium font-heading ${feedback.correct ? "text-green-700" : "text-red-700"}`}
        >
          {verdict}
        </p>
      )}

      {error && <p role="alert" className="text-sm font-body text-red-600">{error}</p>}

      {answered && (
        <button
          type="button"
          onClick={goNext}
          disabled={phase === "moving"}
          className="btn btn-primary w-full py-3 text-base"
        >
          {phase === "moving" && <Loader2 size={16} className="animate-spin" aria-hidden="true" />}
          {finalResp ? "See my result" : "Next question"}
        </button>
      )}
    </div>
  );
}
