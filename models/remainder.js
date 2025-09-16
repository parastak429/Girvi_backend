const mongoose = require("mongoose");

const ReminderSchema = new mongoose.Schema({
    customerId: { type: mongoose.Schema.Types.ObjectId, ref: "Customer", required: true },
    dueDate: { type: Date, required: true },
    messageSent: { type: Boolean, default: false },
}, { timestamps: true });

module.exports = mongoose.model("Reminder", ReminderSchema);
