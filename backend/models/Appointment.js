const mongoose = require("mongoose");

const AppointmentSchema = new mongoose.Schema(
  {
    agencyId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Agency",
      require: true,
    },
    visitorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      require: true,
    },
    hostId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      require: true,
    },
    scheduledCheckin: {
      type: Date,
      require: true
    },
    status: {
      type: String,
      enum: ["requested", "approved", "rejected"],
      default: "requested",
    },
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("Appointment", AppointmentSchema);
