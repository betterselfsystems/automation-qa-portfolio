"use strict";

// Pure decisions for a fictional review desk. No calls, retries or persistence.
function assessResponse(expected, reply) {
  if (typeof expected !== "string" || !expected.trim()) {
    return "missing-request";
  }
  if (reply == null) return "unknown";
  if (typeof reply.reference !== "string" || !reply.reference.trim()) {
    return "incomplete";
  }
  if (reply.reference !== expected) return "mismatch";
  if (reply.status === "accepted") return "acknowledged";
  if (reply.status === "rejected") return "rejected";
  return "incomplete";
}

// Quote decisions use a fixed review day rather than the viewer's clock.
function isDay(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const day = new Date(value + "T00:00:00Z");
  return Number.isFinite(day.getTime()) && day.toISOString().slice(0, 10) === value;
}

function planQuote(quote, reviewDay) {
  if (!isDay(reviewDay)) throw new RangeError("Expected a valid YYYY-MM-DD review day");
  if (quote?.stage === "accepted") return "schedule";
  if (quote?.stage !== "open") return "review";
  if (quote.delivery !== "confirmed") return "verify";
  if (quote.history !== "checked") return "review";
  if (quote.reply !== "none") return "review";
  if (!isDay(quote.followUp)) return "review";
  return quote.followUp > reviewDay ? "wait" : "draft";
}

if (typeof module !== "undefined") module.exports = { assessResponse, planQuote };
