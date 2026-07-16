const express = require("express");
const {
  createAgency,
  updateAgency,
  getAllagencies,
  getAgency,
} = require("../controllers/AgencyController");
const route = express.Router();

/**
 * Path: /api/agencies
 * Method: GET
 * Description: Get all agencies
 */
route.get("/", getAllagencies);

/**
 * Path: /api/agencies
 * Method: POST
 * Description: create a nw agency
 */
route.post("/", createAgency);

/**
 * Path: /api/agencies/:id
 * Method: PUT
 * Description: updadte agency by its id
 */
route.put("/:id", updateAgency);


// agency details
route.get("/:id", getAgency);

module.exports = route;
