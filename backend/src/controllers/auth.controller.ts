import type { Request, Response } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { z } from "zod";
import { prisma } from "../config/prisma.js";
import { asyncHandler, AppError } from "../utils/errors.js";

const loginSchema = z.object({ email: z.string().email(), password: z.string().min(6) });

function sign(userId: string) {
  return jwt.sign({}, process.env.JWT_SECRET || "dev-secret", { subject: userId, expiresIn: "8h" });
}

export const login = asyncHandler(async (req: Request, res: Response) => {
  const { email, password } = loginSchema.parse(req.body);
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user || !(await bcrypt.compare(password, user.password))) throw new AppError(401, "Invalid credentials");
  res.json({ token: sign(user.id), user: { id: user.id, name: user.name, email: user.email, role: user.role } });
});

export const me = asyncHandler(async (req: Request, res: Response) => res.json({ user: req.user }));
