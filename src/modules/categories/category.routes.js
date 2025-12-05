import express from "express";
import { createCategory, listCategories, getCategory, updateCategory, deleteCategory } from "./category.controller.js";
import { protect } from "../../middlewares/auth.js";

const router = express.Router();

router.use(protect);

router.post("/", createCategory);
router.get("/", listCategories);
router.get("/:id", getCategory);
router.put("/:id", updateCategory);
router.delete("/:id", deleteCategory);

export default router;
