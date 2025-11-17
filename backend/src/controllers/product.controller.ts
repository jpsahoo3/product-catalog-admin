import { Request, Response } from "express";
import {
  createProduct,
  updateProduct,
  deleteProduct,
  getProductById,
  listProducts as listProductsService
} from "../services/product.service";

export const listProducts = async (req: Request, res: Response) => {
  const { page, limit, sortBy, sortOrder, search, category } = req.query;

  const result = await listProductsService({
    page: page ? parseInt(page as string, 10) : undefined,
    limit: limit ? parseInt(limit as string, 10) : undefined,
    sortBy: sortBy === "price" ? "price" : undefined,
    sortOrder: sortOrder
      ? ((sortOrder as string).toUpperCase() as "ASC" | "DESC")
      : undefined,
    search: search as string,
    category: category as string
  });

  res.json(result);
};

export const createProductHandler = async (req: Request, res: Response) => {
  const { name, price, image_url, categoryId } = req.body;
  if (!name || !price || !categoryId) {
    return res
      .status(400)
      .json({ message: "name, price and categoryId are required" });
  }

  try {
    const product = await createProduct({
      name,
      price: parseFloat(price),
      image_url,
      categoryId: parseInt(categoryId, 10)
    });
    res.status(201).json(product);
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
};

export const getProductHandler = async (req: Request, res: Response) => {
  const id = parseInt(req.params.id, 10);
  try {
    const product = await getProductById(id);
    res.json(product);
  } catch (err: any) {
    res.status(404).json({ message: err.message });
  }
};

export const updateProductHandler = async (req: Request, res: Response) => {
  const id = parseInt(req.params.id, 10);
  const { name, price, image_url, categoryId } = req.body;

  try {
    const product = await updateProduct(id, {
      name,
      price: price !== undefined ? parseFloat(price) : undefined,
      image_url,
      categoryId: categoryId ? parseInt(categoryId, 10) : undefined
    });
    res.json(product);
  } catch (err: any) {
    if (err.message === "Product not found") {
      res.status(404).json({ message: err.message });
    } else {
      res.status(400).json({ message: err.message });
    }
  }
};

export const deleteProductHandler = async (req: Request, res: Response) => {
  const id = parseInt(req.params.id, 10);
  try {
    await deleteProduct(id);
    res.status(204).send();
  } catch (err: any) {
    res.status(404).json({ message: err.message });
  }
};
