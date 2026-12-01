const { Schema, model } = require("mongoose");

const OrdersSchema = new Schema({
    userId: { type: Schema.Types.ObjectId, ref: "User", index: true },
    name: { type: String, required: true, trim: true },
    qty: { type: Number, required: true, min: 1 },
    price: { type: Number, required: true, min: 0.01 },
    mode: { type: String, required: true, enum: ["BUY", "SELL"] },
    createdAt: { type: Date, default: Date.now },
});

const OrdersModel = model("order", OrdersSchema);

module.exports = { OrdersModel, OrdersSchema };
