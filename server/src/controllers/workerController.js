import mongoose from "mongoose";
import Worker from "../modules/workerModel.js";
import Work from "../modules/workModel.js";
import { createError } from "../middleware/errorHandler.js";

const trades = ["Planting", "Grafting", "Harvesting", "General work"];

export async function createWorker(req, res) {
  const { phone, name, trade, rate } = req.body || {};
  if (typeof phone !== "string" || !/^\d+$/.test(phone.trim())) {
    throw createError(400, "Enter a valid phone number as a string.");
  }
  if (typeof name !== "string" || !name.trim()) {
    throw createError(400, "Name is required.");
  }
  if (!trades.includes(trade)) {
    throw createError(400, "Choose a valid trade.");
  }
  if (typeof rate !== "number" || !Number.isFinite(rate) || rate <= 0) {
    throw createError(400, "Rate must be a number above 0.");
  }
  const worker = await Worker.create({ phone: phone.trim(), name: name.trim(), trade, rate });
  res.status(201).json(worker);
}

export async function getWorkers(req, res) {
  const workers = await Worker.find().sort({ name: 1 });
  res.json(workers);
}

export async function getWorker(req, res) {
  const worker = await Worker.findOne({ phone: req.params.phone });
  if (!worker) {
    throw createError(404, "Worker not found.");
  }
  res.json(worker);
}

export async function deleteWorker(req, res) {
  await mongoose.connection.transaction(async function (session) {
    // Updating the worker also prevents work being added during deletion.
    const worker = await Worker.findOneAndUpdate(
      { phone: req.params.phone },
      { $inc: { __v: 1 } },
      { session, returnDocument: "after" },
    );
    if (!worker) {
      throw createError(404, "Worker not found.");
    }
    const pendingWork = await Work.findOne({ workerPhone: worker.phone, status: "Pending" }).session(session);
    if (pendingWork) {
      throw createError(409, "Clear pending payments before deleting registration.");
    }
    await Worker.deleteOne({ _id: worker._id }).session(session);
  });
  res.json({ message: "Registration deleted." });
}
