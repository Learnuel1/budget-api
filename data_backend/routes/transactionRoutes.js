const express = require("express");
const router = express.Router();
const {
  getTransactions,
  addTransaction,
  deleteTransaction,
} = require("../controllers/transactionController");

// GET all transactions + current balance
router.get("/", getTransactions);


router.post("/", addTransaction);

// DELETE a transaction by ID (balance auto-updates)
router.delete("/:id", deleteTransaction);

module.exports = router;
