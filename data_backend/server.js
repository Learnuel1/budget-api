const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const router = require("./routes/transactionRoutes")
const app = express();
const myEnv = {};
dotenv.config({ processEnv: myEnv });
const cors = require("cors")
app.use(cors()); 
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/transactions", router); // Make sure file name matches

// dotenv.config();

// Connect to MongoDB

// Middleware


// Routes

// Root route (optional, for quick check)
app.get("/", (req, res) => {
  res.send("Budget Tracker API is running!");
});

// Error handling middleware (optional)
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({error:err.message ||"Something broke!"});
}); 
// Start server
const PORT = myEnv.PORT || process.env.PORT || 5000;
app.listen(PORT, async() => {
  try {
    await connectDB();
    console.log(`Server running on port ${PORT}`)
  } catch (error) {
    console.log(error)
    process.exit(-1)
  }
})