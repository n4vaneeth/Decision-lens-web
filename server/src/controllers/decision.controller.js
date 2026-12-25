import Decision from "../models/decision.model.js";
import { scoreDecision } from "../services/scoring.js";

function withResults(decision) {
  const data = decision.toObject();
  return { ...data, results: scoreDecision(data.criteria, data.options) };
}

export async function createDecision(req, res) {
  const decision = await Decision.create(req.body);
  res.status(201).json(withResults(decision));
}

export async function deleteDecision(req, res) {
  const decision = await Decision.findById(req.params.id);
  if (!decision) {
    return res.status(404).json({ error: "Decision not found" });
  }
  await decision.deleteOne();
  res.status(204).send();
}

export async function listDecisions(req, res) {
  const decisions = await Decision.find().sort({ createdAt: -1 });
  res.json(decisions.map(withResults));
}

export async function getDecision(req, res) {
  const decision = await Decision.findById(req.params.id);
  if (!decision) {
    return res.status(404).json({ error: "Decision not found" });
  }
  res.json(withResults(decision));
}

// Scores a decision without saving it. Used when the user moves a weight slider.
export function previewDecision(req, res) {
  res.json({ results: scoreDecision(req.body.criteria, req.body.options) });
}
