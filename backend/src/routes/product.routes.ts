import { Router } from "express";
import multer from "multer";
import { authMiddleware } from "../middleware/auth";
import {
  listProducts,
  createProductHandler,
  getProductHandler,
  updateProductHandler,
  deleteProductHandler
} from "../controllers/product.controller";
import {
  bulkUploadProducts,
  downloadProductsReport
} from "../controllers/product.bulk.controller";

const router = Router();
const upload = multer({ dest: "uploads/" });

router.use(authMiddleware);

// CRUD + list
router.get("/", listProducts);
router.post("/", createProductHandler);
router.get("/:id", getProductHandler);
router.put("/:id", updateProductHandler);
router.delete("/:id", deleteProductHandler);

// bulk upload + report
router.post("/bulk", upload.single("file"), bulkUploadProducts);
router.get("/report", downloadProductsReport);

export default router;
