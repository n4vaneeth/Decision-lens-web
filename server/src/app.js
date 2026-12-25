import express from "express";
import cors from "cors";
import decisionRoutes from "./routes/decision.routes.js";
import { errorHandler } from "./middleware/errorHandler.js";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.use("/api/decisions", decisionRoutes);
app.use(errorHandler);

export default app;
