import express from "express";
import {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
  adjustPrice,
} from "../controllers/product.js";

const router = express.Router();

router.post("/addProduct", createProduct);
router.get("/", getProducts);
router.get("/:id", getProductById);
router.put("/editProduct/:id", updateProduct);
router.delete("/:id", deleteProduct);

// Dynamic pricing endpoint
router.post("/:id/adjust-price", adjustPrice);

export default router;
