const Expense = require("../models/Expense");
const User = require("../models/User");

exports.addExpense = async (req, res) => {
  try {

    const { amount, category, description } = req.body;

    const newExpense = new Expense({
      userId: req.user.userId,
      amount,
      category,
      description
    });

    await newExpense.save();

    const expenses = await Expense.find({
      userId: req.user.userId
    });

    let total = 0;

    expenses.forEach(exp => {
      total += exp.amount;
    });

    const user = await User.findById(req.user.userId);

    let alertMessage = null;

    if (user.monthlyBudget > 0 && total > user.monthlyBudget) {
      alertMessage = "⚠ You exceeded your monthly budget!";
    }

    res.json({
      message: "Expense added successfully",
      totalSpent: total,
      budget: user.monthlyBudget,
      alert: alertMessage
    });

  } catch (error) {

    res.status(500).json({
      message: "Error adding expense"
    });

  }
};

exports.getExpenses = async (req, res) => {
  try {

    const expenses = await Expense.find({
      userId: req.user.userId
    });

    res.json(expenses);

  } catch (error) {

    res.status(500).json({
      message: "Error fetching expenses"
    });

  }
};

exports.deleteExpense = async (req, res) => {
  try {

    const id = req.params.id;

    await Expense.findOneAndDelete({
      _id: id,
      userId: req.user.userId
    });

    res.json({
      message: "Expense deleted successfully"
    });

  } catch (error) {

    res.status(500).json({
      message: "Error deleting expense"
    });

  }
};

exports.getAnalytics = async (req, res) => {
  try {

    const expenses = await Expense.find({
      userId: req.user.userId
    });

    let totalSpent = 0;

    const categoryBreakdown = {};

    expenses.forEach(exp => {

      totalSpent += exp.amount;

      if (!categoryBreakdown[exp.category]) {
        categoryBreakdown[exp.category] = 0;
      }

      categoryBreakdown[exp.category] += exp.amount;

    });

    const user = await User.findById(req.user.userId);

    const remainingBudget = user.monthlyBudget - totalSpent;

    res.json({
      totalSpent,
      budget: user.monthlyBudget,
      remainingBudget,
      categoryBreakdown
    });

  } catch (error) {

    res.status(500).json({
      message: "Error fetching analytics"
    });

  }
};