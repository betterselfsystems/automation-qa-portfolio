"use strict";

const requestId = "REQ-42";
const scenarios = [
  { title: "Timeout", detail: "No response received", reply: null },
  { title: "Wrong reference", detail: "A different request was accepted",
    reply: { reference: "REQ-41", status: "accepted" } },
  { title: "Incomplete response", detail: "Status missing",
    reply: { reference: "REQ-42" } },
  { title: "Rejected", detail: "The service declined the request",
    reply: { reference: "REQ-42", status: "rejected" } },
  { title: "Matching response", detail: "Reference and status agree",
    reply: { reference: "REQ-42", status: "accepted" } }
];

const reviewDay = "2026-06-16";
const quotes = [
  { id: "Q-01", job: "Porch steps", stage: "open", delivery: "confirmed",
    history: "checked", reply: "none", followUp: "2026-06-15",
    note: "The homeowner asked for a check-in on June 15. No newer reply is recorded." },
  { id: "Q-02", job: "Gate repair", stage: "open", delivery: "confirmed",
    history: "checked", reply: "none", followUp: "2026-06-19",
    note: "The customer asked for time until June 19." },
  { id: "Q-03", job: "Kitchen tile", stage: "accepted", delivery: "confirmed",
    note: "The customer accepted on June 13. The start date is still open." },
  { id: "Q-04", job: "Drywall patch", stage: "open", delivery: "confirmed",
    history: "gap", reply: "none", followUp: "2026-06-14",
    note: "A text is mentioned, but the date and contents are missing." },
  { id: "Q-05", job: "Window trim", stage: "open", delivery: "unknown",
    note: "The estimate was prepared on June 12. There’s no record of delivery." }
];

if (typeof module !== "undefined") module.exports = { requestId, scenarios, reviewDay, quotes };
