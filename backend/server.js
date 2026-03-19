const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const expenseRoutes = require("./routes/expenseRoutes");

const app = express();

app.use(cors());
app.use(express.json());

connectDB();

app.get("/", (req, res) => {
  res.send("Expense Tracker Backend Running");
});

app.use("/", authRoutes);
app.use("/", expenseRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});