const mongoose = require("mongoose");

const UdharSchema = new mongoose.Schema({
    customerId: { type: mongoose.Schema.Types.ObjectId, ref: "Customer", required: true },
    itemIds: [{ type: mongoose.Schema.Types.ObjectId, ref: "Item", required: true }],
    type: { type: String, enum: ["credit", "debit"], default: "credit" },
    amount: { type: Number, required: true }, // total credit amount
    balance: { type: Number, required: true }, // remaining amount
    status: { type: String, enum: ["open", "closed"], default: "open" }, // new field
    date: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model("Udhar", UdharSchema);
