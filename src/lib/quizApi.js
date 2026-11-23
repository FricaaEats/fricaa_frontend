import { supabase } from "./supabase.ts";

// supabase-js puts the Response on error.context for non-2xx replies. Read the
// JSON body the same way CheckoutPage.jsx does for create-payment-intent.
export async function readFunctionError(error) {
  try {
    const body = await error?.context?.json();
    return body?.error ?? null;
  } catch {
    return null;
  }
}

// Calls the quiz edge function. Returns { data } or { error: "<code>" }.
export async function quizCall(action, payload = {}) {
  const { data, error } = await supabase.functions.invoke("quiz", {
    body: { action, ...payload },
  });
  if (error) {
    const code = await readFunctionError(error);
    return { error: code ?? "network_error" };
  }
  if (data?.error) return { error: data.error };
  return { data };
}

// One storage slot per page, so /quiz and /special-quiz never resume each other.
const sessionKey = (special) => `fricaa-quiz:${special ? "special" : "regular"}`;
const prizeKey = (special) => `fricaa-quiz-prize:${special ? "special" : "regular"}`;

// Storage can throw (privacy modes, disabled cookies). Fail soft: the page
// still works, it just cannot resume after a reload.
function safe(fn, fallback = null) {
  try {
    return fn();
  } catch {
    return fallback;
  }
}

export const quizStorage = {
  // Survives a reload, gone when the tab closes.
  getSessionToken: (special) => safe(() => sessionStorage.getItem(sessionKey(special))),
  setSessionToken: (special, token) => safe(() => sessionStorage.setItem(sessionKey(special), token)),
  clearSessionToken: (special) => safe(() => sessionStorage.removeItem(sessionKey(special))),

  // Written only for an unclaimed free-meal prize, so a winner can come back later.
  getPrizeToken: (special) => safe(() => localStorage.getItem(prizeKey(special))),
  setPrizeToken: (special, token) => safe(() => localStorage.setItem(prizeKey(special), token)),
  clearPrizeToken: (special) => safe(() => localStorage.removeItem(prizeKey(special))),

  clearAll(special) {
    this.clearSessionToken(special);
    this.clearPrizeToken(special);
  },
};
