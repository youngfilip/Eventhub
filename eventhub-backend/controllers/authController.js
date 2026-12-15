
const Organiser = require("../models/Organiser");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// Organiser registration
const registerOrganiser = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                message: "Please provide name, email and password"
            });
        }

        const existingOrganiser = await Organiser.findOne({ email });

        if (existingOrganiser) {
            return res.status(400).json({
                message: "Email is already registered"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const organiser = await Organiser.create({
            name,
            email,
            password: hashedPassword
        });

        res.status(201).json({
            message: "Organiser registered successfully",
            organiser: {
                id: organiser._id,
                name: organiser.name,
                email: organiser.email
            }
        });

    } catch (error) {
        res.status(500).json({
            message: "Registration failed",
            error: error.message
        });
    }
};

// Organiser login
const loginOrganiser = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Please provide email and password"
            });
        }

        const organiser = await Organiser.findOne({ email });

        if (!organiser) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const isPasswordValid = await bcrypt.compare(
            password,
            organiser.password
        );

        if (!isPasswordValid) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const token = jwt.sign(
            { organiserId: organiser._id },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        res.status(200).json({
            message: "Login successful",
            token,
            organiser: {
                id: organiser._id,
                name: organiser.name,
                email: organiser.email
            }
        });

    } catch (error) {
        res.status(500).json({
            message: "Login failed",
            error: error.message
        });
    }
};

module.exports = {
    registerOrganiser,
    loginOrganiser
};

