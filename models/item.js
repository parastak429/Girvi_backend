const mongoose = require("mongoose");

const ItemSchema = new mongoose.Schema({
    customerId: { type: mongoose.Schema.Types.ObjectId, ref: "Customer", required: true },
    photo: { type: String, default: null },
    weight: { type: Number, required: true },
    purity: { type: Number, required: true },
    description: { type: String, default: "" },
    lockerNumber: { type: String, default: "" },
}, { timestamps: true });

module.exports = mongoose.model("Item", ItemSchema);
