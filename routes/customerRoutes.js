const express = require("express");
const router = express.Router();
const { createCustomer, getCustomers, getCustomerById } = require("../controllers/customerController");

router.post("/", createCustomer);
router.get("/", getCustomers);
router.get("/:id", getCustomerById);

module.exports = router;
