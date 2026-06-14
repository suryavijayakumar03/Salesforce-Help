import { Router } from "express";
import { prisma } from "../config/prisma.js";
import { authenticate } from "../middleware/auth.js";
import { asyncHandler } from "../utils/errors.js";

export const dashboardRoutes = Router();
dashboardRoutes.use(authenticate);
dashboardRoutes.get("/", asyncHandler(async (_req, res) => {
  const [leads, accounts, contacts, opportunities, pipeline] = await Promise.all([
    prisma.lead.count({ where: { deletedAt: null } }),
    prisma.account.count({ where: { deletedAt: null } }),
    prisma.contact.count({ where: { deletedAt: null } }),
    prisma.opportunity.count({ where: { deletedAt: null } }),
    prisma.opportunity.groupBy({ by: ["stage"], where: { deletedAt: null }, _sum: { amount: true }, _count: true })
  ]);
  res.json({ metrics: { leads, accounts, contacts, opportunities }, pipeline });
}));
