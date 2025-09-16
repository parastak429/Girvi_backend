require("dotenv").config();
const mongoose = require("mongoose");

const Customer = require("./models/customer");
const Item = require("./models/item");
const Udhar = require("./models/Udhar");

async function main() {
    try {
        // 1️⃣ Connect to MongoDB
        await mongoose.connect(process.env.MONGO_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log("MongoDB connected");

        // 2️⃣ Create a Customer
        const customer = new Customer({
            name: "Paras Tak",
            phone: "9876543210",
            address: "Pune",
            idType: "Aadhar",      // optional
            idNumber: "1234-5678-9012", // optional
            familyContact: "9876543211" // optional
        });
        await customer.save();
        console.log("Customer created:", customer._id);

        // 3️⃣ Create Items for the Customer
        const item1 = new Item({
            customerId: customer._id,
            weight: 10,
            purity: 22,
            description: "Gold Chain",
            lockerNumber: "L001"
        });
        const item2 = new Item({
            customerId: customer._id,
            weight: 5,
            purity: 24,
            description: "Gold Ring",
            lockerNumber: "L002"
        });

        await item1.save();
        await item2.save();
        console.log("Items created:", item1._id, item2._id);

        // 4️⃣ Create Udhar entry linked to items
        const udhar = new Udhar({
            customerId: customer._id,
            itemIds: [item1._id, item2._id],
            type: "credit",
            amount: 50000,
            balance: 50000
        });
        await udhar.save();
        console.log("Udhar created:", udhar._id);

        // 5️⃣ Fetch Udhar with populated customer and items
        const populatedUdhar = await Udhar.findById(udhar._id)
            .populate("customerId")
            .populate("itemIds");

        console.log("Populated Udhar:\n", JSON.stringify(populatedUdhar, null, 2));

        // Close connection
        mongoose.connection.close();
        console.log("MongoDB connection closed");

    } catch (err) {
        console.error(err);
        mongoose.connection.close();
    }
}

// Run the script
main();
