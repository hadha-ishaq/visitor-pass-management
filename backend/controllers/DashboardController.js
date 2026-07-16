const Pass = require("../models/Pass");
const User = require("../models/User");

exports.overview = async (req, res) => {
  const agencyId = req.user.agencyId;
  try {
    const totalPasses = await Pass.countDocuments({ agencyId });
    const totalEmployees = await User.countDocuments({
      role: "employee",
      agencyId,
    });
    const totalFrontdesk = await User.countDocuments({
      role: "frontdesk",
      agencyId,
    });
    const totalVisitors = await User.countDocuments({
      role: "visitor",
      agencyId,
    });

    const activeVisitors = await Pass.countDocuments({
      status: "active",
      agencyId,
    });
    const scheduledVisitors = await Pass.countDocuments({
      status: "scheduled",
      agencyId,
    });
    const frequentVisitors = await Pass.countDocuments({
      status: "completed",
      agencyId,
    });
    const cancelledPasses = await Pass.countDocuments({
      status: "cancelled",
      agencyId,
    });

    const stats = {
      totalPasses,
      totalEmployees,
      totalFrontdesk,
      totalVisitors,
      activeVisitors,
      scheduledVisitors,
      frequentVisitors,
      cancelledPasses,
    };
    res.status(200).json({
      success: true,
      data: stats,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};
