const mongoose = require("mongoose");

const AgencySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      require: true,
    },
    code: { type: String, require: false },
    adminId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      require: true,
      unique: true,
    },
  },
  { timestamps: true },
);

const Agency = mongoose.model("Agency", AgencySchema);

module.exports = Agency;
