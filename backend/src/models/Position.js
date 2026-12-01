const { Schema, model } = require("mongoose");

const PositionsSchema = new Schema({
    userId: { type: Schema.Types.ObjectId, ref: "User", index: true },
    product: String,
    name: String,
    qty: Number,
    avg: Number,
    price: Number,
    net: String,
    day: String,
    isLoss: Boolean,
});

const PositionsModel = model("position", PositionsSchema);

module.exports = { PositionsModel, PositionsSchema };
