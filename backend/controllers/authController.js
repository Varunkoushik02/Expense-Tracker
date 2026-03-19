const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

exports.registerUser = async (req, res) => {

  try {

    const { name, email, password } = req.body;

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      name,
      email,
      password: hashedPassword
    });

    await newUser.save();

    res.json({ message: "User registered successfully" });

  } catch (error) {

    res.status(500).json({ message: "Registration failed" });

  }

};


exports.loginUser = async (req, res) => {

  try {

    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({ message: "Invalid password" });
    }

    const token = jwt.sign(
      { userId: user._id },
      "secretKey",
      { expiresIn: "1h" }
    );

    res.json({
      message: "Login successful",
      token
    });

  } catch (error) {

    res.status(500).json({ message: "Login failed" });

  }

};
exports.setBudget = async (req, res) => {

  try {

    const { monthlyBudget } = req.body;

    const user = await User.findById(req.user.userId);

    user.monthlyBudget = monthlyBudget;

    await user.save();

    res.json({
      message: "Budget updated successfully",
      monthlyBudget: user.monthlyBudget
    });

  } catch (error) {

    res.status(500).json({
      message: "Error updating budget"
    });

  }

};