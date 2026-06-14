import cors from "cors";
import "dotenv/config";
import express from "express";
import morgan from "morgan";
import { authRoutes } from "./routes/auth.routes.js";
import { accountRoutes, contactRoutes, leadRoutes, opportunityRoutes } from "./routes/record.routes.js";
import { dashboardRoutes } from "./routes/dashboard.routes.js";
import { errorHandler } from "./utils/errors.js";

export const app = express();

app.use(cors({ origin: process.env.CORS_ORIGIN || "http://localhost:5173" }));
app.use(express.json());
app.use(morgan("dev"));

app.get("/", (_req, res) => res.json({
  name: "Lightning CRM API",
  status: "running",
  ui: process.env.CORS_ORIGIN || "http://localhost:5173",
  health: "/health"
}));
app.get("/health", (_req, res) => res.json({ ok: true }));
app.use("/auth", authRoutes);
app.use("/dashboard", dashboardRoutes);
app.use("/leads", leadRoutes);
app.use("/accounts", accountRoutes);
app.use("/contacts", contactRoutes);
app.use("/opportunities", opportunityRoutes);
app.use(errorHandler);
