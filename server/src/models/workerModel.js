import mongoose from "mongoose";

const workerSchema = new mongoose.Schema({
  phone: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    match: /^\d+$/,
  },
  name: {
    type: String,
    required: true,
    trim: true,
  },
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
});

const Worker = mongoose.model("Worker", workerSchema);

export default Worker;
