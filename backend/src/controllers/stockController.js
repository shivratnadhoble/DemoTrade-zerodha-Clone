function createStockController({ getStockData }) {
    const getStock = async (req, res) => {
        const symbol = String(req.params.symbol || "").trim();
        if (!/^[A-Za-z0-9.^=-]{1,20}$/.test(symbol)) {
            return res.status(400).json({ error: "Invalid stock symbol" });
        }
        try {
            const data = await getStockData(symbol);
            res.json(data);
        } catch (err) {
            console.error("STOCK FETCH ERROR:", err);
            res.status(500).json({ error: "Failed to fetch stock data" });
        }
    };

    return { getStock };
}

module.exports = { createStockController };
