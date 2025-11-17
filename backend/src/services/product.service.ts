import { AppDataSource } from "../config/data-source";
import { Product } from "../entities/Product";
import { Category } from "../entities/Category";

const productRepo = AppDataSource.getRepository(Product);
const categoryRepo = AppDataSource.getRepository(Category);

export interface ProductFilterOptions {
  page?: number;
  limit?: number;
  sortBy?: "price";
  sortOrder?: "ASC" | "DESC";
  search?: string;
  category?: string;
}

export const createProduct = async (data: {
  name: string;
  price: number;
  image_url?: string;
  categoryId: number;
}) => {
  const category = await categoryRepo.findOne({ where: { id: data.categoryId } });
  if (!category) {
    throw new Error("Category not found");
  }

  const product = productRepo.create({
    name: data.name,
    price: data.price,
    image_url: data.image_url,
    category
  });

  return productRepo.save(product);
};

export const updateProduct = async (
  id: number,
  data: {
    name?: string;
    price?: number;
    image_url?: string;
    categoryId?: number;
  }
) => {
  const product = await productRepo.findOne({ where: { id } });
  if (!product) {
    throw new Error("Product not found");
  }

  if (data.categoryId) {
    const category = await categoryRepo.findOne({ where: { id: data.categoryId } });
    if (!category) {
      throw new Error("Category not found");
    }
    product.category = category;
  }

  if (data.name !== undefined) product.name = data.name;
  if (data.price !== undefined) product.price = data.price;
  if (data.image_url !== undefined) product.image_url = data.image_url;

  return productRepo.save(product);
};

export const deleteProduct = async (id: number) => {
  const product = await productRepo.findOne({ where: { id } });
  if (!product) throw new Error("Product not found");
  await productRepo.remove(product);
};

export const getProductById = async (id: number) => {
  const product = await productRepo.findOne({
    where: { id },
    relations: ["category"]
  });
  if (!product) throw new Error("Product not found");
  return product;
};

export const listProducts = async (options: ProductFilterOptions) => {
  const page = options.page || 1;
  const limit = options.limit || 10;
  const sortBy = options.sortBy === "price" ? "price" : "created_at";
  const sortOrder = options.sortOrder || "DESC";
  const search = options.search?.toLowerCase() || "";
  const categoryFilter = options.category?.toLowerCase() || "";

  const qb = productRepo
    .createQueryBuilder("product")
    .leftJoinAndSelect("product.category", "category");

  if (search) {
    qb.andWhere(
      "(LOWER(product.name) LIKE :search OR LOWER(category.name) LIKE :search)",
      { search: `%${search}%` }
    );
  }

  if (categoryFilter) {
    qb.andWhere("LOWER(category.name) = :cat", { cat: categoryFilter });
  }

  if (sortBy === "price") {
    qb.orderBy("product.price", sortOrder);
  } else {
    qb.orderBy("product.created_at", "DESC");
  }

  const [items, total] = await qb
    .skip((page - 1) * limit)
    .take(limit)
    .getManyAndCount();

  return {
    data: items,
    page,
    limit,
    total,
    totalPages: Math.ceil(total / limit)
  };
};
