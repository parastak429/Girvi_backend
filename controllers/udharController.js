const Udhar = require("../models/udhar");
const Customer = require("../models/customer");
const Item = require("../models/item");

// Create Udhar
exports.createUdhar = async (req, res) => {
  try {
    const { customerId, itemIds, type, amount } = req.body;

    // Initialize Udhar entry
    const udhar = new Udhar({
      customerId,
      itemIds,
      type,
      amount,
      balance: amount,
      status: "open",
      payments: []
    });

    await udhar.save();
    res.status(201).json(udhar);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get all Udhar entries with customer & items populated
exports.getAllUdhars = async (req, res) => {
  try {
    const udhars = await Udhar.find()
      .populate("customerId")
      .populate("itemIds")
      .sort({ date: -1 });

    res.json(udhars);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Search Udhar by customer info: name / phone / aadhar
exports.searchUdhar = async (req, res) => {
  try {
    const { query } = req.query;

    // Find customers matching the query
    const customers = await Customer.find({
      $or: [
        { name: { $regex: query, $options: "i" } },
        { phone: query },
        { idNumber: query }
      ]
    });

    const customerIds = customers.map(c => c._id);

    const udhars = await Udhar.find({ customerId: { $in: customerIds } })
      .populate("customerId")
      .populate("itemIds");

    res.json(udhars);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Make payment / update status
exports.makePayment = async (req, res) => {
  try {
    const { udharId } = req.params;
    const { amount } = req.body;

    const udhar = await Udhar.findById(udharId);
    if (!udhar) return res.status(404).json({ error: "Udhar not found" });

    if (udhar.status === "closed")
      return res.status(400).json({ error: "Transaction already closed" });

    // Deduct balance
    udhar.balance -= amount;
    if (!udhar.payments) udhar.payments = [];
    udhar.payments.push({ amount });

    // Close if fully paid
    if (udhar.balance <= 0) {
      udhar.balance = 0;
      udhar.status = "closed";
    }

    await udhar.save();
    res.json(udhar);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
