import mongoose from "mongoose";

const workSchema = new mongoose.Schema({
  workerPhone: { type: String, required: true },
  workerName: { type: String, required: true },
  trade: {
    type: String,
    required: true,
    enum: ["Planting", "Grafting", "Harvesting", "General work"],
  },
  rate: {
    type: Number,
    required: true,
    validate: {
      validator: function (value) {
        return Number.isFinite(value) && value > 0;
      },
      message: "Rate must be above 0.",
    },
  },
  startDate: { type: Date, required: true },
  endDate: {
    type: Date,
    required: true,
    validate: {
      validator: function (value) {
        return value >= this.startDate;
      },
      message: "End date cannot be before start date.",
    },
  },
  quantity: {
    type: Number,
    required: true,
    validate: {
      validator: function (value) {
        return Number.isFinite(value) && value > 0;
      },
      message: "Quantity must be above 0.",
    },
  },
  amount: {
    type: Number,
    required: true,
    validate: {
      validator: function (value) {
        return Number.isFinite(value) && value > 0;
      },
      message: "Amount must be above 0.",
    },
  },
  status: {
    type: String,
    enum: ["Pending", "Paid"],
    default: "Pending",
    required: true,
  },
  paidOn: { type: Date, default: null },
});

workSchema.index({ workerPhone: 1, startDate: 1, endDate: 1 });

const Work = mongoose.model("Work", workSchema);

export default Work;
