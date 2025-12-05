// src/modules/transaction/transaction.routes.js
import express from "express";
import { createTransaction, listTransactions, getTransaction, updateTransaction, deleteTransaction } from "./transaction.controller.js";
import { protect } from "../../middlewares/auth.js";

const router = express.Router();

router.use(protect);

router.post("/", createTransaction);
router.get("/", listTransactions);
router.get("/:id", getTransaction);
router.put("/:id", updateTransaction);
router.delete("/:id", deleteTransaction);

export default router;
