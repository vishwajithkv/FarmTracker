import test from "node:test";
import assert from "node:assert/strict";
import Worker from "../src/modules/workerModel.js";
import Work from "../src/modules/workModel.js";
import { createWorker } from "../src/controllers/workerController.js";
import { createWork, getWorks, payWork } from "../src/controllers/workController.js";
import { errorHandler } from "../src/middleware/errorHandler.js";

function workerDetails() {
  return { phone: "9876543210", name: "Test Worker", trade: "Planting", rate: 5 };
}

function workDetails() {
  return {
    workerPhone: "9876543210",
    workerName: "Test Worker",
    trade: "Planting",
    rate: 5,
    startDate: "2026-12-01",
    endDate: "2026-12-02",
    quantity: 10,
    amount: 50,
  };
}

test("worker model accepts all four trades and trims details", async () => {
  for (const trade of ["Planting", "Grafting", "Harvesting", "General work"]) {
    const worker = new Worker({ ...workerDetails(), name: "  Test Worker  ", trade });
    await worker.validate();
    assert.equal(worker.name, "Test Worker");
  }
});

test("worker model rejects invalid registration details", async () => {
  for (const invalid of [{ phone: "abc" }, { name: " " }, { trade: "Other" }, { rate: 0 }, { rate: -1 }, { rate: Infinity }]) {
    await assert.rejects(new Worker({ ...workerDetails(), ...invalid }).validate());
  }
});

test("work model accepts a same-day job and defaults to Pending", async () => {
  const work = new Work({ ...workDetails(), endDate: "2026-12-01" });
  await work.validate();
  assert.equal(work.status, "Pending");
  assert.equal(work.paidOn, null);
});

test("work model rejects invalid dates, rates, quantities, amounts, and statuses", async () => {
  for (const invalid of [{ endDate: "2026-11-30" }, { startDate: "invalid" }, { rate: 0 }, { quantity: 0 }, { quantity: -1 }, { quantity: Infinity }, { amount: 0 }, { status: "Other" }]) {
    await assert.rejects(new Work({ ...workDetails(), ...invalid }).validate());
  }
});

test("registration API rejects missing fields and non-numeric rates before using the database", async () => {
  for (const body of [undefined, {}, { ...workerDetails(), phone: 9876543210 }, { ...workerDetails(), name: " " }, { ...workerDetails(), rate: "5" }, { ...workerDetails(), trade: "Other" }]) {
    await assert.rejects(createWorker({ body }, {}), { statusCode: 400 });
  }
});

test("work API rejects invalid calendar dates, reversed ranges, and non-positive quantities", async () => {
  const details = { workerPhone: "9876543210", startDate: "2026-12-01", endDate: "2026-12-02", quantity: 10 };
  for (const invalid of [{ workerPhone: "abc" }, { quantity: 0 }, { quantity: -1 }, { quantity: "10" }, { startDate: "2026-02-30" }, { startDate: "2026-13-01" }, { startDate: "2026-12-01T12:00:00Z" }, { endDate: "2026-11-30" }, { endDate: "" }]) {
    await assert.rejects(createWork({ body: { ...details, ...invalid } }, {}), { statusCode: 400 });
  }
});

test("work API rejects malformed IDs and phone filters", async () => {
  await assert.rejects(payWork({ params: { id: "not-an-id" } }, {}), { statusCode: 400 });
  for (const phone of ["abc", "", ["123", "456"], { value: "123" }]) {
    await assert.rejects(getWorks({ query: { phone } }, {}), { statusCode: 400 });
  }
});

test("error middleware maps duplicate phones and malformed JSON to useful responses", () => {
  const response = {
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(body) {
      this.body = body;
      return this;
    },
  };
  errorHandler({ code: 11000 }, {}, response, () => {});
  assert.equal(response.statusCode, 409);
  assert.match(response.body.message, /already registered/);
  errorHandler({ type: "entity.parse.failed" }, {}, response, () => {});
  assert.equal(response.statusCode, 400);
});
