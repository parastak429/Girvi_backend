const express = require("express");
const router = express.Router();
const {
  createUdhar,
  getAllUdhars,
  searchUdhar,
  makePayment
} = require("../controllers/udharController");

// Create Udhar
router.post("/", createUdhar);

// Get all Udhar
router.get("/", getAllUdhars);

// Search Udhar by customer name / phone / aadhar
router.get("/search", searchUdhar);

// Make payment / update status
router.put("/:udharId/pay", makePayment);

module.exports = router;
