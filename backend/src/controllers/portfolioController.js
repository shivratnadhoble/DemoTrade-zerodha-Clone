function createPortfolioController({ HoldingsModel, PositionsModel }) {
    const getAllHoldings = async (req, res) => {
        try {
            let holdings = await HoldingsModel.find({ userId: req.user.id });
            if (holdings.length === 0) {
                holdings = await HoldingsModel.find({
                    $or: [{ userId: { $exists: false } }, { userId: null }],
                });
            }
            res.json(holdings);
        } catch (err) {
            console.error("HOLDINGS ERROR:", err);
            res.status(500).json({ error: "Failed to fetch holdings" });
        }
    };

    const getAllPositions = async (req, res) => {
        try {
            let positions = await PositionsModel.find({ userId: req.user.id });
            if (positions.length === 0) {
                positions = await PositionsModel.find({
                    $or: [{ userId: { $exists: false } }, { userId: null }],
                });
            }
            res.json(positions);
        } catch (err) {
            console.error("POSITIONS ERROR:", err);
            res.status(500).json({ error: "Failed to fetch positions" });
        }
    };

    return { getAllHoldings, getAllPositions };
}

module.exports = { createPortfolioController };
