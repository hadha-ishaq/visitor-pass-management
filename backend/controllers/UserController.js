const User = require("../models/User");
const validator = require("validator");
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// create a new user
exports.createUser = async (req, res) => {
  const agencyId = req.user.agencyId;
  const { name, email, password, role } = req.body;
  let errors = [];

  const allowedRoles = ["admin", "employee", "frontdesk", "visitor"];

  if (!name || name.trim() == "") {
    errors.push("Name is required");
  }

  if (!email || email.trim() == "") {
    errors.push("Email is required");
  } else {
    if (!validator.isEmail(email)) {
      errors.push("Invalid email");
    } else {
      const exists = await User.findOne({ email });
      if (exists) {
        errors.push("User already exists with this email");
      }
    }
  }

  if (!validator.isStrongPassword(password)) {
    errors.push("Your password is weak");
  }

  if (!allowedRoles.includes(role)) {
    errors.push("Invalid role");
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      errors,
    });
  }

  const salt = await bcrypt.genSalt(10);
  const hash = await bcrypt.hash(password, salt);

  try {
    const response = await User.create({
      name,
      email,
      password: hash,
      role,
      agencyId,
    });
    res.status(201).json({
      success: true,
      data: response,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// get all users
exports.getAllUsers = async (req, res) => {
  try {
    const agencyId = req.user.agencyId;
    const { role } = req.query;

    let filters = { agencyId };
    if (role) filters = { ...filters, role };

    if (req.user.role === "employee") filters = { ...filters, _id: req.user._id };

    const users = await User.find(filters).select("-password");
    if (!users || users.length == 0) {
      return res.status(404).json({
        success: false,
        message: "No user found",
      });
    }
    res.status(200).json({
      success: true,
      data: users,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// get user by id
exports.getUser = async (req, res) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ success: false, message: "Inavalid id" });
  }

  const user = await User.findById(id).select("-password");
  if (!user) {
    return res.status(404).json({ success: false, message: "User not found" });
  }

  res.json({ success: true, data: user });
};

// update user by id
exports.updateUser = async (req, res) => {
  const { id } = req.params;
  let errors = [];
  if (!mongoose.Types.ObjectId.isValid(id)) {
    errors.push("Invalid id");
  }

  const { name, email, role } = req.body;

  const allowedRoles = ["admin", "employee", "frontdesk", "visitor"];

  if (!name || name.trim() == "") {
    errors.push("name is required");
  }

  if (!email || email.trim() == "") {
    errors.push("email is required");
  } else {
    if (!validator.isEmail(email)) {
      errors.push("invalid email");
    } else {
      const exists = await User.findOne({ email });
      if (exists) {
        errors.push("email already exists");
      }
    }
  }

  if (!allowedRoles.includes(role)) {
    errors.push("invalid role");
  }

  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }

  try {
    const response = await User.findByIdAndUpdate(
      id,
      { name, email, role },
      { new: true },
    );
    res.status(201).json({
      success: true,
      data: response,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// delete user by id
exports.deleteUser = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ success: false, message: "Inavalid id" });
  }

  try {
    const response = await User.findByIdAndDelete(id);
    if (!response) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }
    res.status(201).json({
      success: true,
      data: response,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// login user
exports.loginUser = async (req, res) => {
  const { email, password } = req.body;

  let errors = [];

  if (!email || email.trim() == "") {
    errors.push("Email is required");
  }

  if (!password || password.trim() == "") {
    errors.push("Password is required");
  }

  if (errors.length > 0) {
    return res.status(400).json({ sucess: false, errors });
  }

  const user = await User.findOne({ email }).populate("agencyId");
  if (!user) {
    return res.status(401).json({
      sucess: false,
      message: "Invalid credentials",
    });
  }

  // match password
  const match = await bcrypt.compare(password, user.password);
  if (!match) {
    return res.status(401).json({
      sucess: false,
      message: "Invalid credentials",
    });
  }

  const token = jwt.sign({ user }, process.env.JWT_SECRET, {
    expiresIn: "1d",
  });

  res.status(200).json({
    success: true,
    data: {
      name: user.name,
      email: user.email,
      token,
      role: user.role,
      agency: user.agencyId,
    },
  });
};
