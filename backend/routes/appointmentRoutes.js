const express = require("express");
const router = express.Router();
const { requireAuth } = require("../middleware/requireAuth");
const {
  getAllAppointments,
  createAppointment,
  actAppointment,
  deleteAppointment,
} = require("../controllers/AppointmentController");

router.get("/", requireAuth([]), getAllAppointments);

router.post("/", requireAuth(["admin", "employee"]), createAppointment);

router.patch(
  "/:id/:action",
  requireAuth(["admin", "employee"]),
  actAppointment,
);

router.delete("/:id", requireAuth(["admin", "employee"]), deleteAppointment); // delete

module.exports = router;
