import { Request, Response } from "express";
import { AppDataSource } from "../config/data-source";
import { Category } from "../entities/Category";

const repo = AppDataSource.getRepository(Category);

export const listCategories = async (_req: Request, res: Response) => {
  const categories = await repo.find();
  res.json(categories);
};

export const createCategory = async (req: Request, res: Response) => {
  const { name } = req.body;
  if (!name) return res.status(400).json({ message: "name is required" });

  const exists = await repo.findOne({ where: { name } });
  if (exists) return res.status(409).json({ message: "Category already exists" });

  const category = repo.create({ name });
  await repo.save(category);
  res.status(201).json(category);
};

export const getCategory = async (req: Request, res: Response) => {
  const id = parseInt(req.params.id, 10);
  const category = await repo.findOne({ where: { id } });
  if (!category) return res.status(404).json({ message: "Category not found" });
  res.json(category);
};

export const updateCategory = async (req: Request, res: Response) => {
  const id = parseInt(req.params.id, 10);
  const { name } = req.body;

  const category = await repo.findOne({ where: { id } });
  if (!category) return res.status(404).json({ message: "Category not found" });

  if (name) category.name = name;
  await repo.save(category);
  res.json(category);
};

export const deleteCategory = async (req: Request, res: Response) => {
  const id = parseInt(req.params.id, 10);
  const category = await repo.findOne({ where: { id } });
  if (!category) return res.status(404).json({ message: "Category not found" });

  await repo.remove(category);
  res.status(204).send();
};
