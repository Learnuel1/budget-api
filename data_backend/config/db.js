const { connect } = require("mongoose");
const dotenv = require("dotenv");
// write .env to a custom object instead of mutating process.env
const myEnv = {};
dotenv.config({ processEnv: myEnv });
const connectDB = async () => {
  try {
    console.log(`MongoDB Connecting...`);
     // prefer values from the custom object, fall back to process.env
     await connect(myEnv.MONGO_URI ?? process.env.MONGO_URI);
    console.log(`MongoDB Connected:`);
  } catch (error) { 
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};
module.exports = connectDB;
