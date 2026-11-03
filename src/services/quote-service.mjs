export const QUOTE_LIMIT = 99;
export const QUOTE_WINDOW_MS = 24 * 60 * 60 * 1000;
export const QUOTE_STORAGE_KEY = "palomo.zoro-quotes.v1";
const endpoint =
  "https://api.animechan.io/v1/quotes/random?character=Roronoa%20Zoro";

// Reserve requests before sending them. Web Locks serializes tabs on this origin.
export function createQuoteService({
  storage,
  fetchQuote = globalThis.fetch,
  now = Date.now,
  locks,
} = {}) {
  let queue = Promise.resolve();
  function read() {
    const raw = storage.getItem(QUOTE_STORAGE_KEY);
    let saved;
    try {
      saved = raw ? JSON.parse(raw) : {};
    } catch {
      saved = {};
    }
    const quotes = Array.isArray(saved?.quotes)
      ? [
          ...new Set(
            saved.quotes
              .filter((value) => typeof value === "string" && value.trim())
              .map((value) => value.slice(0, 2500)),
          ),
        ].slice(-50)
      : [];
    const start = Number.isFinite(saved?.windowStartedAt)
      ? saved.windowStartedAt
      : null;
    const active = start !== null && now() < start + QUOTE_WINDOW_MS;
    return {
      windowStartedAt: active ? start : null,
      requests:
        active && Number.isInteger(saved.requests)
          ? Math.min(QUOTE_LIMIT, Math.max(0, saved.requests))
          : 0,
      blockedUntil:
        Number.isFinite(saved?.blockedUntil) && saved.blockedUntil > now()
          ? saved.blockedUntil
          : 0,
      quotes,
    };
  }
  function write(state) {
    storage.setItem(QUOTE_STORAGE_KEY, JSON.stringify(state));
  }
  function info(state) {
    return {
      remaining: Math.max(0, QUOTE_LIMIT - state.requests),
      resetsAt: Math.max(
        state.blockedUntil,
        state.windowStartedAt === null
          ? 0
          : state.windowStartedAt + QUOTE_WINDOW_MS,
      ),
      paused: state.requests >= QUOTE_LIMIT || state.blockedUntil > now(),
    };
  }
  function cached(state, reason) {
    const quote = state.quotes.length
      ? state.quotes[Math.floor(Math.random() * state.quotes.length)]
      : null;
    return { quote, source: quote ? "saved" : "none", reason, ...info(state) };
  }
  async function request() {
    let state;
    try {
      state = read();
      if (info(state).paused) return cached(state, "limit");
      state.windowStartedAt ??= now();
      state.requests += 1;
      // Fail closed when persistent storage is unavailable: refreshing cannot bypass the cap.
      write(state);
    } catch {
      return {
        quote: null,
        source: "none",
        reason: "storage",
        remaining: 0,
        resetsAt: 0,
        paused: true,
      };
    }
    try {
      const response = await fetchQuote(endpoint, {
        signal: AbortSignal.timeout(7000),
      });
      if (response.status === 429) {
        const retry = response.headers?.get("Retry-After");
        const retryAt =
          retry && /^\d+(\.\d+)?$/.test(retry)
            ? now() + Number(retry) * 1000
            : Date.parse(retry || "");
        state.blockedUntil = Math.max(
          state.windowStartedAt + QUOTE_WINDOW_MS,
          Number.isFinite(retryAt) ? retryAt : 0,
        );
        write(state);
        return cached(state, "limit");
      }
      if (!response.ok) throw new Error("Quote service unavailable");
      const { data } = await response.json();
      if (
        data?.character?.name !== "Roronoa Zoro" ||
        data?.anime?.name !== "One Piece" ||
        typeof data.content !== "string" ||
        !data.content.trim()
      ) {
        throw new Error("Unexpected quote");
      }
      const quote = data.content.trim().slice(0, 2500);
      state.quotes = [...new Set([...state.quotes, quote])].slice(-50);
      try {
        write(state);
      } catch {
        /* The request reservation is already persisted. */
      }
      return { quote, source: "live", reason: null, ...info(state) };
    } catch {
      return cached(state, "unavailable");
    }
  }
  return {
    getQuote() {
      const run = () =>
        locks?.request ? locks.request(QUOTE_STORAGE_KEY, request) : request();
      const result = queue.then(run, run);
      queue = result.catch(() => {});
      return result;
    },
    getStatus() {
      try {
        return info(read());
      } catch {
        return { remaining: 0, resetsAt: 0, paused: true, reason: "storage" };
      }
    },
  };
}
