const express = require("express");

const router = express.Router();

const expenseController = require("../controllers/expenseController");
const authMiddleware = require("../middleware/authMiddleware");

router.post("/addExpense", authMiddleware, expenseController.addExpense);

router.get("/expenses", authMiddleware, expenseController.getExpenses);

router.delete("/expense/:id", authMiddleware, expenseController.deleteExpense);

router.get("/analytics", authMiddleware, expenseController.getAnalytics);

module.exports = router;