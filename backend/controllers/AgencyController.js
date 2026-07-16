const Agency = require("../models/Agency");
const User = require("../models/User");
const { createUser } = require("./UserController");
const validator = require("validator");
const bcrypt = require("bcrypt");
const { default: mongoose } = require("mongoose");

exports.getAllagencies = async (req, res) => {
  try {
    const agencies = await Agency.find().select("-adminId");
    res.status(200).json({
      success: true,
      data: agencies,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// get agency details by id
exports.getAgency = async (req, res) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ success: false, message: "Invalid id" });
  }

  const agency = await Agency.findOne({ _id: id });
  if (!agency) {
    return res.status(404).json({
      success: false,
      message: "Agency not found",
    });
  }

  return res.status(200).json({ success: true, data: agency });
};

// create agency
exports.createAgency = async (req, res) => {
  const { name, email, password } = req.body;

  const role = "admin";

  if (!name || name == "" || name == " ") {
    return res.status(400).json({
      success: false,
      message: "name is required",
    });
  }

  //   const nameExists = await Agency.findOne({ name });
  //   if (nameExists) {
  //     return res.status(400).json({
  //       success: false,
  //       message: "An agency with the same name already exists",
  //     });
  //   }

  if (!validator.isEmail(email)) {
    return res.status(400).json({
      success: false,
      message: "email is not valid",
    });
  }

  const emailExists = await User.findOne({ email });
  if (emailExists) {
    return res.status(400).json({
      success: false,
      message: "email already exists",
    });
  }

  if (!validator.isStrongPassword(password)) {
    return res.status(400).json({
      success: false,
      message: "password is weak",
    });
  }

  const salt = await bcrypt.genSalt(10);
  const hash = await bcrypt.hash(password, salt);

  // create admin first
  try {
    const user = await User.create({ name, email, password: hash, role });
    const response = await Agency.create({ name, adminId: user._id });
    const updatedUser = await User.findByIdAndUpdate(
      user._id,
      {
        agencyId: response._id,
      },
      { new: true },
    );
    res.status(201).json({
      success: true,
      data: {
        agencyId: response._id,
        name: updatedUser.name,
        email: updatedUser.email,
      },
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// update agency
exports.updateAgency = async (req, res) => {
  const { id } = req.params;
  const { name } = req.body;
  if (!name || name == "" || name == " ") {
    return res.status(400).json({
      success: false,
      message: "name is required",
    });
  }

  try {
    const response = await Agency.findByIdAndUpdate(
      id,
      { name },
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
