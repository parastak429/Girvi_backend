const Customer = require("../models/customer");

// Create or get existing customer by phone
exports.createCustomer = async (req, res) => {
  try {
    const { name, phone, address, idType, idNumber, familyContact } = req.body;

    let customer = await Customer.findOne({ phone });
    if (!customer) {
      customer = new Customer({ name, phone, address, idType, idNumber, familyContact });
      await customer.save();
    }

    res.status(201).json(customer);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get all customers
exports.getCustomers = async (req, res) => {
  try {
    const customers = await Customer.find();
    res.json(customers);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get single customer
exports.getCustomerById = async (req, res) => {
  try {
    const customer = await Customer.findById(req.params.id);
    if (!customer) return res.status(404).json({ error: "Customer not found" });
    res.json(customer);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
