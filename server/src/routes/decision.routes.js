import { Router } from "express";
import {
  createDecision,
  deleteDecision,
  getDecision,
  listDecisions,
  previewDecision,
} from "../controllers/decision.controller.js";
import { validate } from "../middleware/validate.js";
import { decisionSchema } from "../validation/decision.schema.js";

const router = Router();

router.get("/", listDecisions);
router.post("/", validate(decisionSchema), createDecision);
router.post("/preview", validate(decisionSchema), previewDecision);
router.get("/:id", getDecision);
router.delete("/:id", deleteDecision);

export default router;
