import express from "express";
import {
  createCategory,
  getCategories,
  getCategoryById,
  updateCategory,
  deleteCategory,
} from "../controllers/category.js";

const router = express.Router();

router.post("/addCategory", createCategory);
router.get("/getCategories", getCategories);
router.get("/:id", getCategoryById);
router.put("/editCategory/:id", updateCategory);
router.delete("/deleteCategory/:id", deleteCategory);

export default router;
