async function placeOrderAndSyncHoldings({ OrdersModel, HoldingsModel, userId, name, qty, price, mode }) {
    const order = new OrdersModel({
        userId,
        name,
        qty,
        price,
        mode,
    });
    await order.save();

    // Copy-on-first-trade: seed user-scoped holdings from unowned base holdings if empty
    const userHoldings = await HoldingsModel.find({ userId });
    if (userHoldings.length === 0) {
        const baseHoldings = await HoldingsModel.find({
            $or: [{ userId: { $exists: false } }, { userId: null }],
        });
        if (baseHoldings.length > 0 && typeof HoldingsModel.insertMany === "function") {
            await HoldingsModel.insertMany(
                baseHoldings.map((h) => ({
                    userId,
                    name: h.name,
                    qty: h.qty,
                    avg: h.avg,
                    price: h.price,
                    net: h.net,
                    day: h.day,
                    isLoss: h.isLoss,
                }))
            );
        }
    }

    const existingHolding = await HoldingsModel.findOne({ userId, name });
    if (mode === "BUY") {
        if (existingHolding) {
            const totalQty = existingHolding.qty + qty;
            const newAvg = ((existingHolding.avg * existingHolding.qty) + (price * qty)) / totalQty;
            existingHolding.qty = totalQty;
            existingHolding.avg = Number(newAvg.toFixed(2));
            existingHolding.price = price;
            await existingHolding.save();
        } else {
            const newHolding = new HoldingsModel({
                userId,
                name,
                qty,
                avg: price,
                price,
                net: "+0.00%",
                day: "+0.00%",
                isLoss: false,
            });
            await newHolding.save();
        }
    } else if (existingHolding) {
        const remainingQty = existingHolding.qty - qty;
        if (remainingQty <= 0) {
            await HoldingsModel.deleteOne({ _id: existingHolding._id });
        } else {
            existingHolding.qty = remainingQty;
            existingHolding.price = price;
            await existingHolding.save();
        }
    }

    return order;
}

module.exports = { placeOrderAndSyncHoldings };
