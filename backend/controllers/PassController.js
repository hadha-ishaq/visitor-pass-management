const { default: mongoose } = require("mongoose");
const Pass = require("../models/Pass");
const Agency = require("../models/Agency");
const User = require("../models/User");
const validator = require("validator");
const generatePdfBadge = require("../utils/generatePdfBadge");
const sendPassEmail = require("../utils/sendPassEmail");

/* SendMail Funcction */
// const sendPassEmail = async (pass) => {
//   const data = {
//     service_id: process.env.EMAILJS_SERVICE_ID,
//     template_id: process.env.EMAILJS_TEMPLATE_ID,
//     user_id: process.env.EMAILJS_PUBLIC_KEY,
//     template_params: {
//       visitor_name: pass.visitorName,
//       email: pass.visitorEmail,
//       agency_name: pass.agencyId?.name,
//       pass_code: pass.passCode,
//       scheduled_checkin: new Date(pass.scheduledCheckin).toLocaleString(),
//       host_email: pass.hostId?.email,
//       pass_link: `http://localhost:5173/pass/${pass.passCode}`,
//     },
//   };

//   try {
//     const res = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify(data),
//     });

//     // EmailJS returns plain text, not JSON
//     const text = await res.text();
//     console.log(data);
//     console.log("EmailJS response:", text);
//   } catch (err) {
//     console.error("EmailJS error:", err.message);
//   }
// };

// get all passes

exports.getAllPasses = async (req, res) => {
  try {
    const agencyId = req.user.agencyId;
    const role = req.user.role;

    let filters = {};
    if (role === "admin" || role === "frontdesk") {
      filters = { agencyId };
    } else if (role === "employee") {
      filters = { agencyId, hostId: req.user._id };
    } else if (role === "visitor") {
      filters = { agencyId, visitorEmail: req.user.email };
    }

    const passes = await Pass.find(filters)
      .populate("hostId", "name email")
      .sort({ createdAt: -1 });
    if (!passes || passes.length == 0) {
      return res.status(404).json({
        sucess: false,
        message: "No pass found",
      });
    }

    res.status(200).json({
      sucess: true,
      data: passes,
    });
  } catch (err) {
    res.status(500).json({
      sucess: false,
      message: err.message,
    });
  }
};

// get all passes of a visitor
exports.getVisitorPasses = async (req, res) => {
  const { _id } = req.body;
  try {
    const passes = await Pass.find({ visitorId: _id });
    if (!passes || passes.length == 0) {
      return res.status(404).json({
        sucess: false,
        message: "No pass found",
      });
    }

    res.status(200).json({
      sucess: false,
      data: passes,
    });
  } catch (err) {
    res.status(500).json({
      sucess: false,
      message: err.message,
    });
  }
};

// create pass
exports.createPass = async (req, res) => {
  const {
    agencyId,
    visitorId,
    visitorName,
    visitorEmail,
    hostId,
    scheduledCheckin,
  } = req.body;
  let errors = [];

  if (!visitorName || visitorName.trim() == "") {
    errors.push("visitorName is required");
  }

  if (!visitorEmail || visitorEmail.trim() == "") {
    errors.push("visitorEmail is required");
  } else {
    if (!validator.isEmail(visitorEmail)) {
      errors.push("Invalid visitorEmail");
    }
  }

  // validate ids
  if (!mongoose.Types.ObjectId.isValid(agencyId)) {
    errors.push("Invalid agencyId");
  } else {
    const agency = await Agency.findById(agencyId);
    if (!agency) errors.push("Agency not found");
  }

  //   if (!mongoose.Types.ObjectId.isValid(visitorId)) {
  //     errors.push("Invalid visitorId");
  //   } else {
  //     try {
  //       const agency = await User.findById(agencyId);
  //       if (!agency) errors.push("Visitor not found");
  //     } catch (err) {
  //       errors.push(err.message);
  //     }
  //   }

  if (!mongoose.Types.ObjectId.isValid(hostId)) {
    errors.push("Invalid hostId");
  } else {
    const host = await User.findById(hostId);
    if (!host) errors.push("Host not found");
  }

  if (errors.length > 0) {
    return res.status(400).json({
      sucess: false,
      message: errors,
    });
  }

  const passCode = Pass.generateCode();

  try {
    const response = await Pass.create({
      agencyId,
      visitorId,
      visitorName,
      visitorEmail,
      hostId,
      passCode,
      scheduledCheckin,
    });
    const populatedPass = await Pass.findById(response._id)
      .populate("agencyId")
      .populate("hostId");
    const pdfPath = await generatePdfBadge(populatedPass);
    await sendPassEmail(populatedPass, pdfPath);

    res.status(201).json({
      sucess: true,
      data: response,
    });
  } catch (err) {
    res.status(500).json({
      sucess: false,
      message: err.message,
    });
  }
};

// get pass by id
exports.getPass = async (req, res) => {
  const { id } = req.params;
  // if (!mongoose.Types.ObjectId.isValid(id)) {
  //   return res.status(400).json({ success: false, message: "Inavalid id" });
  // }

  const pass = await Pass.findOne({ passCode: id })
    .populate("agencyId", "name")
    .populate("hostId", "name email");
  if (!pass) {
    return res.status(404).json({ success: false, message: "Pass not found" });
  }

  res.json({ success: true, data: pass });
};

// update pass by id (status, check-in, check-out)
exports.updatePassStatus = async (req, res) => {
  const { id, type } = req.params;
  const agencyId = req.user.agencyId;

  const allowedTypes = ["checkin", "checkout"];

  if (!allowedTypes.includes(type)) {
    return res
      .status(400)
      .json({ success: false, message: "only checkin/checkout allowed" });
  }

  let updateObj = {};

  if (type === "checkin") {
    updateObj = { status: "active", actualCheckin: new Date() };
  }
  if (type === "checkout") {
    updateObj = { status: "completed", actualCheckout: new Date() };
  }

  const pass = await Pass.findOne({ passCode: id, agencyId });

  if (!pass) {
    return res.status(404).json({ success: false, message: "Pass not found" });
  }

  if (
    type === "checkin" &&
    (pass.status === "active" || pass.status === "completed")
  ) {
    return res
      .status(404)
      .json({ success: false, message: "Pass is already used" });
  }

  if (
    type === "checkin" &&
    new Date(pass.scheduledCheckin).toDateString() !== new Date().toDateString()
  ) {
    return res.status(404).json({
      success: false,
      message: `Pass is scheduled for: ${new Date(pass.scheduledCheckin).toDateString()}`,
    });
  }

  if (type === "checkout" && pass.status !== "active") {
    return res
      .status(404)
      .json({ success: false, message: "Pass has not checkedin" });
  }

  try {
    const response = await Pass.findOneAndUpdate(
      { passCode: id, agencyId },
      updateObj,
      {
        new: true,
      },
    );
    if (!response) {
      return res
        .status(404)
        .json({ success: false, message: "Pass not found" });
    }
    res.status(200).json({
      success: true,
      data: response,
    });
  } catch (err) {
    res.status(500).json({
      sucess: false,
      message: err.message,
    });
  }

  res.json({ success: true, data: pass });
};

// delete pass by id
exports.deletePass = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ success: false, message: "Inavalid id" });
  }

  try {
    const response = await Pass.findByIdAndDelete(id);
    if (!response) {
      return res.status(404).json({
        success: false,
        message: "Pass not found",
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
