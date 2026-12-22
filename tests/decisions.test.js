"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const { assessResponse, planQuote } = require("../examples/rules");
const { requestId, scenarios, reviewDay, quotes } = require("../examples/fixtures");

const responseCases = ["unknown", "mismatch", "incomplete", "rejected", "acknowledged"];
scenarios.forEach(({title, reply}, index) => {
  test("Response / " + title, () => {
    assert.equal(assessResponse(requestId, reply), responseCases[index]);
  });
});

test("Missing request cannot be acknowledged even if both IDs are blank", () => {
  assert.equal(assessResponse("", { reference: "", status: "accepted" }), "missing-request");
});

test("Only an exact, explicit acceptance is acknowledged", () => {
  for (const status of ["ok", "ACCEPTED", true, 200, null]) {
    assert.equal(assessResponse(requestId, {reference: requestId, status}), "incomplete");
  }
  assert.equal(assessResponse(requestId, {status: "accepted"}), "incomplete");
  assert.equal(assessResponse(requestId, {reference: requestId + " ", status: "accepted"}), "mismatch");
});

const quoteCases = ["draft", "wait", "schedule", "review", "verify"];
quotes.forEach((quote, index) => {
  test("Quote / " + quote.job, () => {
    assert.equal(planQuote(quote, reviewDay), quoteCases[index]);
  });
});

test("A requested date becomes due on the day itself", () => {
  assert.equal(planQuote(quotes[1], "2026-06-18"), "wait");
  assert.equal(planQuote(quotes[1], "2026-06-19"), "draft");
});

test("A new reply or incomplete history overrides the due date", () => {
  for (const change of [{reply:"yes"}, {reply:undefined}, {history:"gap"}, {history:undefined}]) {
    assert.equal(planQuote({...quotes[0], ...change}, reviewDay), "review");
  }
});

test("Unknown stages and impossible dates never qualify for a draft", () => {
  for (const change of [{stage:"closed"}, {followUp:"2026-02-30"}, {followUp:undefined}]) {
    assert.equal(planQuote({...quotes[0], ...change}, reviewDay), "review");
  }
  assert.throws(() => planQuote(quotes[0], "invalid"), RangeError);
});

test("Replaying the same input does not mutate the quote or change the decision", () => {
  const quote = Object.freeze({...quotes[0]});
  assert.equal(planQuote(quote, reviewDay), "draft");
  assert.equal(planQuote(quote, reviewDay), "draft");
});
