import { Request, Response } from "express";
import { AppDataSource } from "../config/data-source";
import { User } from "../entities/User";
import bcrypt from "bcryptjs";

const userRepo = AppDataSource.getRepository(User);

export const listUsers = async (_req: Request, res: Response) => {
  const users = await userRepo.find({
    select: ["id", "email", "created_at", "updated_at"]
  });
  res.json(users);
};

export const createUser = async (req: Request, res: Response) => {
  const { email, password } = req.body;
  if (!email || !password)
    return res.status(400).json({ message: "email and password required" });

  const exists = await userRepo.findOne({ where: { email } });
  if (exists) return res.status(409).json({ message: "Email already in use" });

  const hash = await bcrypt.hash(password, 10);
  const user = userRepo.create({ email, password_hash: hash });
  await userRepo.save(user);
  res.status(201).json({ id: user.id, email: user.email });
};

export const updateUser = async (req: Request, res: Response) => {
  const id = parseInt(req.params.id, 10);
  const { email, password } = req.body;

  const user = await userRepo.findOne({ where: { id } });
  if (!user) return res.status(404).json({ message: "User not found" });

  if (email) user.email = email;
  if (password) user.password_hash = await bcrypt.hash(password, 10);

  await userRepo.save(user);
  res.json({ id: user.id, email: user.email });
};

export const deleteUser = async (req: Request, res: Response) => {
  const id = parseInt(req.params.id, 10);
  const user = await userRepo.findOne({ where: { id } });
  if (!user) return res.status(404).json({ message: "User not found" });

  await userRepo.remove(user);
  res.status(204).send();
};
