const jwt = require("jsonwebtoken");
const User = require("../models/User");

exports.requireAuth = (allowedRoles = []) => {
  return async (req, res, next) => {
    const token = req.headers.authorization?.split(" ")[1];

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Authorization token required",
      });
    }

    try {
      const { _id } = jwt.verify(token, process.env.JWT_SECRET).user;
      req.user = await User.findOne({ _id });
      if (allowedRoles.length > 0 && !allowedRoles.includes(req.user.role)) {
        return res.status(401).json({
          success: false,
          message: "Forbidden",
        });
      }
      next();
    } catch (err) {
      return res.status(401).json({
        success: false,
        message: err.message,
        data: req.user,
      });
    }
  };
};
