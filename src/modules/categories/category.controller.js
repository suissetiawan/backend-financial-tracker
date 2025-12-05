import asyncHandler from "express-async-handler";
import Category from "./category.model.js";

// Create
export const createCategory = asyncHandler(async (req, res) => {
  let { name } = req.body;

  if (!name) {
    res.status(400);
    throw new Error("Name is required");
  }

  name = name.trim().toLowerCase();

  const exists = await Category.findOne({ name, user: req.user._id });
  if (exists) {
    res.status(400);
    throw new Error("Category already exists");
  }

  const category = await Category.create({ name, user: req.user._id });
  res.status(201).json(category);
});

// List (user's categories)
export const listCategories = asyncHandler(async (req, res) => {
  const categories = await Category.find({ user: req.user._id }).sort("name");
  res.json(categories);
});

// Get single
export const getCategory = asyncHandler(async (req, res) => {
  const category = await Category.findOne({ _id: req.params.id, user: req.user._id });
  if (!category) {
    res.status(404);
    throw new Error("Category not found");
  }
  res.json(category);
});

// Update
export const updateCategory = asyncHandler(async (req, res) => {
  const category = await Category.findOne({ _id: req.params.id, user: req.user._id });
  if (!category) {
    res.status(404);
    throw new Error("Category not found");
  }
  if (req.body.name) category.name = req.body.name.toLowerCase();
  const updated = await category.save();
  res.json(updated);
});

// Delete
export const deleteCategory = asyncHandler(async (req, res) => {
  const category = await Category.findOne({ _id: req.params.id, user: req.user._id });
  if (!category) {
    res.status(404);
    throw new Error("Category not found");
  }
  await category.deleteOne();
  res.json({ message: "Category removed" });
});
