const { default: mongoose } = require("mongoose");
const Appointment = require("../models/Appointment");
const User = require("../models/User");

// all appointments
exports.getAllAppointments = async (req, res) => {
  const { role, agencyId } = req.user;

  let filters = { agencyId };

  if (role === "employee") {
    filters = { hostId: req.user._id, agencyId };
  }

  const appointments = await Appointment.find(filters)
    .populate("hostId", "name email")
    .populate("visitorId", "name email");
  if (!appointments || !appointments.length) {
    return res.status(404).json({
      success: false,
      message: "No appointments founde",
    });
  }

  res.status(200).json({
    success: true,
    data: appointments,
  });
};

// create appointment
exports.createAppointment = async (req, res) => {
  const agencyId = req.user.agencyId;

  const { visitorId, hostId, scheduledCheckin } = req.body;

  if (!mongoose.Types.ObjectId.isValid(visitorId)) {
    return res.status(400).json({
      success: false,
      message: "Invalid Visitor id",
    });
  }

  if (!mongoose.Types.ObjectId.isValid(hostId)) {
    return res.status(400).json({
      success: false,
      message: "Invalid Host id",
    });
  }

  const visitor = User.findById(visitorId);
  if (!visitor) {
    return res.status(404).json({
      success: false,
      message: "Visitor not found",
    });
  }

  try {
    const resp = Appointment.create({
      agencyId,
      visitorId,
      hostId,
      scheduledCheckin,
    });
    res.status(201).json({
      success: true,
      data: resp,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// approve/reject appointment
exports.actAppointment = async (req, res) => {
  const { id, action } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({
      success: false,
      message: "Invalid id",
    });
  }

  if (action !== "reject" && action !== "approve") {
    return res.status(400).json({
      success: false,
      message: "Invalid action, only approve & reject allowed",
    });
  }

  const status = action === "approve" ? "approved" : "rejected";

  try {
    const updatedAppointment = await Appointment.findByIdAndUpdate(
      id,
      { status },
      { new: true },
    );
    if (!updatedAppointment) {
      return res.status(404).json({
        success: false,
        message: "appointment not found",
      });
    }
    res.status(200).json({
      success: true,
      data: updatedAppointment,
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// delete appointment
exports.deleteAppointment = async (req, res) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({
      success: false,
      message: "Invalid id",
    });
  }
  try {
    const resp = await Appointment.findByIdAndDelete(id);
    if (!resp) {
      return res.status(404).json({
        success: false,
        message: "Appointment not found",
      });
    }

    res.status(200).json({
      success: true,
      data: resp,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};
