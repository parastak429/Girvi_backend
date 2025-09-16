const mongoose = require("mongoose");

const CustomerSchema = new mongoose.Schema({
    name: { type: String, required: true },
    phone: { type: String, required: true, unique: true },
    address: { type: String, required: true },
    idPhoto: { type: String, default: null }, // optional photo of ID document
    idType: { type: String, enum: ["Aadhar", "PAN", "Voter ID", "Other"], default: null },
    idNumber: { type: String, default: null }, // optional ID number
    familyContact: { type: String, default: null },
}, { timestamps: true });

module.exports = mongoose.model("Customer", CustomerSchema);
