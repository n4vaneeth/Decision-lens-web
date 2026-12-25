import mongoose from "mongoose";

const criterionSchema = new mongoose.Schema(
  {
    id: { type: String, required: true },
    name: { type: String, required: true },
    weight: { type: Number, required: true, min: 0 },
  },
  { _id: false }
);

const optionSchema = new mongoose.Schema(
  {
    id: { type: String, required: true },
    name: { type: String, required: true },
    scores: { type: Object, required: true },
  },
  { _id: false }
);

const decisionSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    criteria: [criterionSchema],
    options: [optionSchema],
  },
  { timestamps: true }
);

export default mongoose.model("Decision", decisionSchema);
