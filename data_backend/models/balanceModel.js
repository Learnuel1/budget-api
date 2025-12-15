const mongoose = require('mongoose');
const { v4: uuidv4 } = require('uuid');

const balanceSchema = new mongoose.Schema({
    _id: { type: String, default: uuidv4 }, // UUID as ID
    currentBalance: { type: Number, default: 0 }
}, { collection: "balance" });

module.exports = mongoose.model("Balance", balanceSchema);
