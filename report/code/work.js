import mongoose from "mongoose";
import Worker from "../modules/workerModel.js";
import Work from "../modules/workModel.js";
import { createError } from "../middleware/errorHandler.js";

function parseWorkDate(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return null;
  }
  const date = new Date(value + "T00:00:00.000Z");
  if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== value) {
    return null;
  }
  return date;
}

export async function createWork(req, res) {
  const { workerPhone, startDate, endDate, quantity } = req.body || {};
  if (typeof workerPhone !== "string" || !/^\d+$/.test(workerPhone.trim())) {
    throw createError(400, "Select a valid worker phone number.");
  }
  if (typeof quantity !== "number" || !Number.isFinite(quantity) || quantity <= 0) {
    throw createError(400, "Quantity must be a number above 0.");
  }
  const start = parseWorkDate(startDate);
  const end = parseWorkDate(endDate);
  if (!start || !end) {
    throw createError(400, "Enter valid start and end dates in YYYY-MM-DD format.");
  }
  if (end < start) {
    throw createError(400, "End date cannot be before start date.");
  }

  const work = await mongoose.connection.transaction(async function (session) {
    // Requests for the same worker take turns, so date checks stay reliable.
    const worker = await Worker.findOneAndUpdate(
      { phone: workerPhone.trim() },
      { $inc: { __v: 1 } },
      { session, returnDocument: "after" },
    );
    if (!worker) {
      throw createError(404, "Worker not found.");
    }
    const overlap = await Work.findOne({
      workerPhone: worker.phone,
      startDate: { $lte: end },
      endDate: { $gte: start },
    }).session(session);
    if (overlap) {
      throw createError(409, "This worker already has work recorded during these dates.");
    }
    const amount = Math.round(worker.rate * quantity * 100) / 100;
    if (!Number.isFinite(amount) || amount <= 0) {
      throw createError(400, "Enter a quantity that gives a valid amount above 0.");
    }
    const newWork = new Work({
      workerPhone: worker.phone,
      workerName: worker.name,
      trade: worker.trade,
      rate: worker.rate,
      startDate: start,
      endDate: end,
      quantity,
      amount,
      status: "Pending",
      paidOn: null,
    });
    await newWork.save({ session });
    return newWork;
  });
  res.status(201).json(work);
}

export async function getWorks(req, res) {
  const filter = {};
  if (req.query.phone !== undefined) {
    if (typeof req.query.phone !== "string" || !/^\d+$/.test(req.query.phone)) {
      throw createError(400, "Enter a valid phone filter.");
    }
    filter.workerPhone = req.query.phone;
  }
  const works = await Work.find(filter).sort({ startDate: -1, _id: -1 });
  res.json(works);
}

export async function payWork(req, res) {
  if (!mongoose.isObjectIdOrHexString(req.params.id)) {
    throw createError(400, "Invalid work record ID.");
  }
  const work = await Work.findOneAndUpdate(
    { _id: req.params.id, status: "Pending" },
    { $set: { status: "Paid", paidOn: new Date() } },
    { returnDocument: "after", runValidators: true },
  );
  if (!work) {
    const existingWork = await Work.findById(req.params.id);
    if (!existingWork) {
      throw createError(404, "Work record not found.");
    }
    throw createError(409, "This record has already been paid.");
  }
  res.json(work);
}
