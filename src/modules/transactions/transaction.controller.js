import asyncHandler from "express-async-handler";
import Transaction from "./transaction.model.js";

// Create
export const createTransaction = asyncHandler(async (req, res) => {
  const { amount, type, category, description, date } = req.body;
  if (amount == null || !type) {
    res.status(400);
    throw new Error("amount and type are required");
  }
  const tx = await Transaction.create({
    user: req.user._id,
    amount,
    type,
    category,
    description,
    date,
  });
  res.status(201).json(tx);
});

// List (with optional filters)
export const listTransactions = asyncHandler(async (req, res) => {
  const { type, from, to } = req.query;
  const filter = { user: req.user._id };
  if (type) filter.type = type;
  if (from || to) filter.date = {};
  if (from) filter.date.$gte = new Date(from);
  if (to) filter.date.$lte = new Date(to);

  const transactions = await Transaction.find(filter).sort({ date: -1 }).populate("category");
  res.json(transactions);
});

// Get single
export const getTransaction = asyncHandler(async (req, res) => {
  const tx = await Transaction.findOne({ _id: req.params.id, user: req.user._id }).populate("category");
  if (!tx) {
    res.status(404);
    throw new Error("Transaction not found");
  }
  res.json(tx);
});

// Update
export const updateTransaction = asyncHandler(async (req, res) => {
  const tx = await Transaction.findOne({ _id: req.params.id, user: req.user._id });
  if (!tx) {
    res.status(404);
    throw new Error("Transaction not found");
  }
  const { amount, type, category, description, date } = req.body;
  if (amount != null) tx.amount = amount;
  if (type) tx.type = type;
  if (category) tx.category = category;
  if (description !== undefined) tx.description = description;
  if (date) tx.date = date;
  const updated = await tx.save();
  res.json(updated);
});

// Delete
export const deleteTransaction = asyncHandler(async (req, res) => {
  const tx = await Transaction.findOne({ _id: req.params.id, user: req.user._id });
  if (!tx) {
    res.status(404);
    throw new Error("Transaction not found");
  }
  await tx.deleteOne();
  res.json({ message: "Transaction removed" });
});
