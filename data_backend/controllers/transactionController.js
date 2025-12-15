const Transaction = require("../models/transactionModel");
const Balance = require("../models/balanceModel");

// GET all transactions + current balance
exports.getTransactions = async (req, res) => {
  try {
    const transactions = await Transaction.find().sort({ createdAt: -1 });
    const balanceDoc = await Balance.findOne();

    res.json({
      transactions,
      currentBalance: balanceDoc ? balanceDoc.currentBalance : 0,
      balanceID: balanceDoc ? balanceDoc._id : null
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ADD a transaction
exports.addTransaction = async (req, res) => {
  const { description, amount, type } = req.body;

  if (!description || !amount || !type) {
    return res.status(400).json({ message: "Please provide description, amount, and type" });
  }

  try {
    // Handle amount change
    let finalAmount = Number(amount);
    if (type === "expense") finalAmount = -Math.abs(finalAmount);
    else finalAmount = Math.abs(finalAmount);

    const transaction = await Transaction.create({
      description,
      amount: finalAmount,
      type
    });

    // this is to Recalculate balance
    const all = await Transaction.find();
    const balanceValue = all.reduce((sum, t) => sum + t.amount, 0);

    // Update or create balance doc
    let balanceDoc = await Balance.findOne();
    if (!balanceDoc) {
      balanceDoc = await Balance.create({ currentBalance: balanceValue });
    } else {
      balanceDoc.currentBalance = balanceValue;
      await balanceDoc.save();
    }

    res.status(201).json({
      transaction,
      currentBalance: balanceDoc.currentBalance,
      balanceID: balanceDoc._id
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE a transaction by ID
exports.deleteTransaction = async (req, res) => {
  try {
    const transaction = await Transaction.findByIdAndDelete(req.params.id);
    if (!transaction) return res.status(404).json({ message: "Transaction not found" });

    // Recalculate balance after deletion
    const all = await Transaction.find();
    const balanceValue = all.reduce((sum, t) => sum + t.amount, 0);

    let balanceDoc = await Balance.findOne();
    if (balanceDoc) {
      balanceDoc.currentBalance = balanceValue;
      await balanceDoc.save();
    }

    res.json({
      message: "Transaction removed",
      currentBalance: balanceDoc ? balanceDoc.currentBalance : 0
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};







