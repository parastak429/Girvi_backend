const mongoose = require("mongoose");

const ReceiptSchema = new mongoose.Schema({
    udharId: { type: mongoose.Schema.Types.ObjectId, ref: "Udhar", required: true },
    pdfUrl: { type: String, required: true },
    date: { type: Date, default: Date.now },
}, { timestamps: true });

module.exports = mongoose.model("Receipt", ReceiptSchema);
