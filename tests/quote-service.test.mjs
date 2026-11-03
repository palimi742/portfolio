import test from "node:test";
import assert from "node:assert/strict";
import {
  createQuoteService,
  QUOTE_STORAGE_KEY,
  QUOTE_WINDOW_MS,
} from "../src/services/quote-service.mjs";
const success = (content = "A test quote.") => ({
  ok: true,
  status: 200,
  json: async () => ({
    data: {
      content,
      character: { name: "Roronoa Zoro" },
      anime: { name: "One Piece" },
    },
  }),
});
function fixture({ count = 0, quotes = [] } = {}) {
  let time = 1_800_000_000_000;
  let calls = 0;
  let response = async () => success();
  const values = new Map();
  const storage = {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
  };
  if (count)
    storage.setItem(
      QUOTE_STORAGE_KEY,
      JSON.stringify({ windowStartedAt: time, requests: count, quotes }),
    );
  const args = {
    storage,
    now: () => time,
    fetchQuote: async (...args) => {
      calls++;
      return response(...args);
    },
  };
  return {
    storage,
    args,
    service: createQuoteService(args),
    calls: () => calls,
    advance: (ms) => {
      time += ms;
    },
    respond: (fn) => {
      response = fn;
    },
    state: () => JSON.parse(storage.getItem(QUOTE_STORAGE_KEY)),
  };
}
test("99th request is allowed; 100th is blocked, including after a refresh", async () => {
  const f = fixture({ count: 98 });
  assert.equal((await f.service.getQuote()).source, "live");
  assert.equal(f.state().requests, 99);
  assert.equal((await f.service.getQuote()).reason, "limit");
  const refreshed = createQuoteService(f.args);
  assert.equal((await refreshed.getQuote()).source, "saved");
  assert.equal(f.calls(), 1);
});
test("resets exactly 24 hours after the first request, not after the last", async () => {
  const f = fixture({ count: 98 });
  f.advance(2 * 60 * 60 * 1000);
  await f.service.getQuote();
  f.advance(QUOTE_WINDOW_MS - 2 * 60 * 60 * 1000 - 1);
  assert.equal((await f.service.getQuote()).reason, "limit");
  assert.equal(f.calls(), 1);
  f.advance(1);
  assert.equal((await f.service.getQuote()).source, "live");
  assert.equal(f.state().requests, 1);
  assert.equal(f.calls(), 2);
});
test("saved quotes survive refreshes and a new quota window", async () => {
  const f = fixture({ count: 99, quotes: ["Previously saved."] });
  const fresh = createQuoteService(f.args);
  assert.equal((await fresh.getQuote()).quote, "Previously saved.");
  f.advance(QUOTE_WINDOW_MS);
  f.respond(async () => {
    throw Error("Network unavailable");
  });
  assert.equal((await fresh.getQuote()).quote, "Previously saved.");
  assert.equal(f.state().requests, 1);
});
test("failed requests consume a reservation and do not exceed 99", async () => {
  const f = fixture({ count: 98 });
  f.respond(async () => {
    throw Error("Network unavailable");
  });
  assert.equal((await f.service.getQuote()).reason, "unavailable");
  assert.equal(f.state().requests, 99);
  assert.equal((await f.service.getQuote()).reason, "limit");
  assert.equal(f.calls(), 1);
});
test("storage failures stop requests instead of bypassing the persistent cap", async () => {
  let calls = 0;
  const service = createQuoteService({
    storage: {
      getItem() {
        throw Error("Blocked");
      },
    },
    fetchQuote: async () => {
      calls++;
      return success();
    },
  });
  assert.equal((await service.getQuote()).reason, "storage");
  assert.equal(calls, 0);
  const f = fixture();
  f.storage.setItem = () => {
    throw Error("Storage full");
  };
  assert.equal((await f.service.getQuote()).reason, "storage");
  assert.equal(f.calls(), 0);
});
test("429 pauses further requests until reset, using saved quotes", async () => {
  const f = fixture({ count: 1, quotes: ["Saved."] });
  f.respond(async () => ({
    ok: false,
    status: 429,
    headers: { get: () => null },
  }));
  assert.equal((await f.service.getQuote()).quote, "Saved.");
  assert.equal((await f.service.getQuote()).reason, "limit");
  assert.equal(f.calls(), 1);
  f.advance(QUOTE_WINDOW_MS);
  f.respond(async () => success());
  assert.equal((await f.service.getQuote()).source, "live");
  assert.equal(f.state().requests, 1);
});
test("longer Retry-After instructions are respected", async () => {
  const f = fixture({ count: 1 });
  f.respond(async () => ({
    ok: false,
    status: 429,
    headers: { get: () => String((2 * QUOTE_WINDOW_MS) / 1000) },
  }));
  await f.service.getQuote();
  f.advance(QUOTE_WINDOW_MS);
  assert.equal((await f.service.getQuote()).reason, "limit");
  assert.equal(f.calls(), 1);
});
test("concurrent tabs cannot reserve beyond 99 when Web Locks are available", async () => {
  const f = fixture({ count: 98 });
  let queue = Promise.resolve();
  const locks = {
    request: (_key, callback) => {
      const result = queue.then(callback);
      queue = result.catch(() => {});
      return result;
    },
  };
  const tabs = Array.from({ length: 3 }, () =>
    createQuoteService({ ...f.args, locks }),
  );
  const results = await Promise.all(tabs.map((tab) => tab.getQuote()));
  assert.equal(f.calls(), 1);
  assert.equal(results.filter((result) => result.source === "live").length, 1);
  assert.equal(f.state().requests, 99);
});
test("a new window begins on the first click, not page load", async () => {
  const f = fixture();
  assert.equal(f.service.getStatus().resetsAt, 0);
  assert.equal(f.storage.getItem(QUOTE_STORAGE_KEY), null);
  f.advance(12345);
  const result = await f.service.getQuote();
  assert.equal(result.resetsAt, f.state().windowStartedAt + QUOTE_WINDOW_MS);
  assert.equal(f.state().requests, 1);
});
