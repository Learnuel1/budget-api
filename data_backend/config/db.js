const { connect } = require("mongoose");
// require("dotenv").config() 
const connectDB = async () => {
  try {
    console.log(`MongoDB Connecting...`);
     await connect("mongodb://localhost:27017/transactionDB");
    console.log(`MongoDB Connected:`);
  } catch (error) { 
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};
module.exports = connectDB;
