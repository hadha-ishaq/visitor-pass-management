const mongoose = require("mongoose");

const PassSchema = new mongoose.Schema(
  {
    agencyId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Agency",
      require: true,
    },
    visitorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      require: false,
    },
    visitorName: { type: String, require: true },
    visitorEmail: { type: String, require: true },
    hostId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      require: true,
    },
    status: {
      type: String,
      enum: ["scheduled", "active", "completed", "cancelled"],
      default: "scheduled",
    },
    passCode: { type: String, unique: true, require: true },
    scheduledCheckin: { type: Date, require: true },
    actualCheckin: { type: Date },
    actualCheckout: { type: Date },
  },
  { timestamps: true },
);

PassSchema.statics.generateCode = () => {
  const today = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  const random = Math.floor(1000 + Math.random() * 9000);
  return `PS-${today}-${random}`;
};

const Pass = mongoose.model("Pass", PassSchema);

module.exports = Pass;
