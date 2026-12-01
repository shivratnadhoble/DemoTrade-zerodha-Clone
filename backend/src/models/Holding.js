const { Schema, model } = require("mongoose");

const HoldingsSchema = new Schema({
    userId: { type: Schema.Types.ObjectId, ref: "User", index: true },
    name: String,
    qty: Number,
    avg: Number,
    price: Number,
    net: String,
    day: String,
    isLoss: Boolean,
});

const HoldingsModel = model("holding", HoldingsSchema);

module.exports = { HoldingsModel, HoldingsSchema };
