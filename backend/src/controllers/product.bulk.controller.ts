import { Request, Response } from "express";
import { createReadStream } from "fs";
import { PassThrough } from "stream";
import csv from "csv-parser";
import { AppDataSource } from "../config/data-source";
import { Product } from "../entities/Product";
import { Category } from "../entities/Category";

export const bulkUploadProducts = async (req: Request, res: Response) => {
  if (!req.file) return res.status(400).json({ message: "File is required" });

  const productRepo = AppDataSource.getRepository(Product);
  const categoryRepo = AppDataSource.getRepository(Category);
  const filePath = req.file.path;

  const batch: any[] = [];
  const batchSize = 500;

  const processBatch = async (rows: any[]) => {
    for (const row of rows) {
      const { name, price, image_url, category_name } = row;
      if (!name || !price || !category_name) continue;

      let category = await categoryRepo.findOne({ where: { name: category_name } });
      if (!category) {
        category = categoryRepo.create({ name: category_name });
        await categoryRepo.save(category);
      }

      const product = productRepo.create({
        name,
        price: parseFloat(price),
        image_url,
        category
      });

      await productRepo.save(product);
    }
  };

  const stream = createReadStream(filePath).pipe(csv());

  stream.on("data", (row) => {
    batch.push(row);
    if (batch.length >= batchSize) {
      stream.pause();
      processBatch(batch.splice(0, batch.length)).then(() => {
        stream.resume();
      });
    }
  });

  stream.on("end", async () => {
    if (batch.length) {
      await processBatch(batch);
    }
    res.json({ message: "Bulk upload completed" });
  });

  stream.on("error", (err) => {
    console.error(err);
    res.status(500).json({ message: "Error processing file" });
  });
};

export const downloadProductsReport = async (_req: Request, res: Response) => {
  const productRepo = AppDataSource.getRepository(Product);
  const products = await productRepo.find({ relations: ["category"] });

  res.setHeader("Content-Type", "text/csv");
  res.setHeader("Content-Disposition", 'attachment; filename="products.csv"');

  const stream = new PassThrough();
  stream.pipe(res);

  stream.write("unique_id,name,price,image_url,category_name\n");
  for (const p of products) {
    const line = `${p.unique_id},"${p.name.replace(
      /"/g,
      '""'
    )}",${p.price},${p.image_url || ""},${p.category?.name || ""}\n`;
    stream.write(line);
  }
  stream.end();
};
