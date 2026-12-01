const bcrypt = require("bcryptjs");
const { signToken } = require("../utils/jwt");

function createAuthController({ User }) {
    const signup = async (req, res) => {
        try {
            const email = String(req.body?.email || "").trim().toLowerCase();
            const username = String(req.body?.username || "").trim();
            const password = String(req.body?.password || "");
            const fullName = String(req.body?.fullName || "").trim();

            if (!email || !username || !password || !fullName) {
                return res.status(400).json({ message: "All fields are required" });
            }
            if (password.length < 6) {
                return res.status(400).json({ message: "Password must be at least 6 characters" });
            }

            const existingUser = await User.findOne({ email });
            if (existingUser) {
                return res.status(400).json({ message: "User already exists with this email" });
            }

            const existingUserByName = await User.findOne({ username });
            if (existingUserByName) {
                return res.status(400).json({ message: "Username already taken" });
            }

            const user = new User({ email, username, password, fullName });
            await user.save();

            res.status(201).json({ message: "User registered successfully", success: true });
        } catch (err) {
            console.error("SIGNUP ERROR:", err);
            if (err && err.code === 11000) {
                return res.status(400).json({ message: "Email or username already exists" });
            }
            if (err && err.name === "ValidationError") {
                return res.status(400).json({ message: err.message });
            }
            res.status(500).json({ message: err?.message || "Internal server error during signup" });
        }
    };

    const login = async (req, res) => {
        try {
            const email = String(req.body?.email || "").trim().toLowerCase();
            const password = String(req.body?.password || "");

            if (!email || !password) {
                return res.status(400).json({ message: "All fields are required" });
            }

            const user = await User.findOne({ email });
            if (!user) {
                return res.status(404).json({ message: "User not found" });
            }

            const isPasswordValid = await bcrypt.compare(password, user.password);
            if (!isPasswordValid) {
                return res.status(401).json({ message: "Invalid password" });
            }

            const safeUser = typeof user.toObject === "function" ? user.toObject() : { ...user };
            delete safeUser.password;

            const token = signToken({
                id: String(safeUser._id),
                email: safeUser.email,
                fullName: safeUser.fullName,
                createdAt: safeUser.createdAt,
            });

            res.cookie("authToken", token, {
                httpOnly: true,
                sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
                secure: process.env.NODE_ENV === "production",
                maxAge: 7 * 24 * 60 * 60 * 1000,
            });

            res.status(200).json({
                message: "Login successful",
                success: true,
                token,
                user: safeUser,
            });
        } catch (err) {
            console.error("LOGIN ERROR:", err);
            res.status(500).json({ message: "Internal server error" });
        }
    };

    const logout = (req, res) => {
        res.clearCookie("authToken");
        res.status(200).json({ success: true, message: "Logged out" });
    };

    const getMe = async (req, res) => {
        try {
            const user = await User.findById(req.user.id);
            if (!user) {
                return res.status(404).json({ message: "User not found" });
            }
            const safeUser = typeof user.toObject === "function" ? user.toObject() : { ...user };
            delete safeUser.password;
            res.json({ user: safeUser });
        } catch (err) {
            console.error("ME ERROR:", err);
            res.status(500).json({ message: "Failed to load user profile" });
        }
    };

    return { signup, login, logout, getMe };
}

module.exports = { createAuthController };
