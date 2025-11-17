import { Router } from "express";
import {
  listCategories,
  createCategory,
  getCategory,
  updateCategory,
  deleteCategory
} from "../controllers/category.controller";
import { authMiddleware } from "../middleware/auth";

const router = Router();

router.use(authMiddleware);

router.get("/", listCategories);
router.post("/", createCategory);
router.get("/:id", getCategory);
router.put("/:id", updateCategory);
router.delete("/:id", deleteCategory);

export default router;
