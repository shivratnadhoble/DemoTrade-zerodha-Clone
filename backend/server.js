require("dotenv").config();

const { connectDB } = require("./src/config/db");
const { createApp } = require("./src/app");

const PORT = process.env.PORT || 3002;

connectDB()
    .then(() => {
        const app = createApp();
        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    })
    .catch((err) => {
        console.error("DB connection error:", err);
        process.exit(1);
    });
