import test from "node:test";
import assert from "node:assert/strict";
import { once } from "node:events";
import mongoose from "mongoose";
import "dotenv/config";
import app from "../src/app.js";
import Worker from "../src/modules/workerModel.js";
import Work from "../src/modules/workModel.js";

test("worker and payment API with an isolated Atlas test database", { timeout: 90000 }, async (t) => {
  const databaseName = "farm_tracker_api_test_" + Date.now();
  let server;
  let connected = false;
  try {
    await mongoose.connect(process.env.MONGO_URI, { dbName: databaseName, serverSelectionTimeoutMS: 15000 });
    connected = true;
    await Worker.init();
    await Work.init();
    server = app.listen(0, "127.0.0.1");
    await once(server, "listening");
    const baseUrl = "http://127.0.0.1:" + server.address().port;

    async function request(method, path, body) {
      const options = { method, headers: { "Content-Type": "application/json" } };
      if (body !== undefined) {
        options.body = JSON.stringify(body);
      }
      const response = await fetch(baseUrl + path, options);
      return { status: response.status, body: await response.json() };
    }

    const phone = "9000000001";
    const registration = { phone, name: "API Test Worker", trade: "Planting", rate: 5 };
    let workId;

    await t.test("registers once per phone and fetches worker details", async () => {
      assert.equal((await request("POST", "/api/workers", registration)).status, 201);
      assert.equal((await request("POST", "/api/workers", registration)).status, 409);
      const worker = await request("GET", "/api/workers/" + phone);
      assert.equal(worker.body.rate, 5);
      const workers = await request("GET", "/api/workers");
      assert.equal(workers.body.length, 1);
    });

    await t.test("calculates amount from the registered rate and ignores client payment fields", async () => {
      const result = await request("POST", "/api/works", {
        workerPhone: phone, startDate: "2026-12-01", endDate: "2026-12-02", quantity: 10,
        workerName: "Fake", trade: "Harvesting", rate: 999, amount: 1, status: "Paid", paidOn: "2026-01-01",
      });
      assert.equal(result.status, 201);
      assert.equal(result.body.amount, 50);
      assert.equal(result.body.rate, 5);
      assert.equal(result.body.trade, "Planting");
      assert.equal(result.body.workerName, registration.name);
      assert.equal(result.body.status, "Pending");
      assert.equal(result.body.paidOn, null);
      workId = result.body._id;
    });

    await t.test("rejects overlap including a shared boundary date", async () => {
      const result = await request("POST", "/api/works", { workerPhone: phone, startDate: "2026-12-02", endDate: "2026-12-03", quantity: 10 });
      assert.equal(result.status, 409);
    });

    await t.test("blocks pending registration deletion and supports phone filtering", async () => {
      assert.equal((await request("DELETE", "/api/workers/" + phone)).status, 409);
      assert.equal((await request("GET", "/api/works?phone=" + phone)).body.length, 1);
      assert.equal((await request("GET", "/api/works?phone=9000000002")).body.length, 0);
    });

    await t.test("simultaneous payments can only pay a record once", async () => {
      const results = await Promise.all([
        request("PATCH", "/api/works/" + workId + "/pay"),
        request("PATCH", "/api/works/" + workId + "/pay"),
      ]);
      assert.deepEqual(results.map((result) => result.status).sort(), [200, 409]);
      const paidResult = results.find((result) => result.status === 200);
      assert.equal(paidResult.body.status, "Paid");
      assert.ok(paidResult.body.paidOn);
      assert.equal((await request("PATCH", "/api/works/" + workId + "/pay")).status, 409);
    });

    await t.test("simultaneous overlapping work creates only one record", async () => {
      const details = { workerPhone: phone, startDate: "2026-12-10", endDate: "2026-12-10", quantity: 1 };
      const results = await Promise.all([request("POST", "/api/works", details), request("POST", "/api/works", details)]);
      assert.deepEqual(results.map((result) => result.status).sort(), [201, 409]);
      const newWork = results.find((result) => result.status === 201);
      assert.equal((await request("PATCH", "/api/works/" + newWork.body._id + "/pay")).status, 200);
    });

    await t.test("deletes a cleared registration and retains paid history", async () => {
      assert.equal((await request("DELETE", "/api/workers/" + phone)).status, 200);
      assert.equal((await request("GET", "/api/workers/" + phone)).status, 404);
      assert.equal((await request("GET", "/api/works?phone=" + phone)).body.length, 2);
      const missingWorker = await request("POST", "/api/works", { workerPhone: phone, startDate: "2026-12-20", endDate: "2026-12-20", quantity: 1 });
      assert.equal(missingWorker.status, 404);
    });

    await t.test("returns useful errors for invalid IDs and unknown routes", async () => {
      assert.equal((await request("PATCH", "/api/works/invalid/pay")).status, 400);
      assert.equal((await request("PATCH", "/api/works/000000000000000000000000/pay")).status, 404);
      assert.equal((await request("GET", "/api/unknown")).status, 404);
    });
  } finally {
    if (server) {
      await new Promise((resolve, reject) => {
        server.close((error) => {
          if (error) {
            reject(error);
          } else {
            resolve();
          }
        });
      });
    }
    if (connected && mongoose.connection.name === databaseName) {
      await mongoose.connection.dropDatabase();
    }
    await mongoose.disconnect();
  }
});
