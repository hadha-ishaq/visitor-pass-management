const express = require("express");
const {
  getAllPasses,
  createPass,
  getPass,
  deletePass,
  updatePassStatus,
  getVisitorPasses,
} = require("../controllers/PassController");
const { requireAuth } = require("../middleware/requireAuth");
const router = express.Router();

// get pass by id
router.get("/:id", getPass);

router.use(requireAuth([]));

// get all passes list
router.get(
  "/",
  requireAuth(["admin", "frontdesk", "employee", "visitor"]),
  getAllPasses,
);

// get all passes of a visitor
router.get("/visitor", getVisitorPasses);

// create a new pass
router.post("/", createPass);

// get pass by id
router.get("/:id", getPass);

// check-in/ check-out pass by id
router.patch("/:id/:type", updatePassStatus);

// delete pass by id
router.delete("/:id", deletePass);

module.exports = router;
