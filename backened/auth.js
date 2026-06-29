import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { sql } from "./dbconfig.js";
import { transporter } from "./mailer.js";

const router = express.Router();

// TEMP OTP STORE
const otpStore = {};

/* REGISTER - SEND OTP */
router.post("/register", async (req, res) => {
    try {

        const { username, password, email } = req.body;

        if (!username || !password || !email) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        // ✅ CLEAN EMAIL
        const cleanEmail = email.trim().toLowerCase();

        // ✅ HASH PASSWORD
        const hashedPassword = await bcrypt.hash(password, 10);

        // ✅ GENERATE OTP
        const otp = String(
            Math.floor(100000 + Math.random() * 900000)
        );

        // ✅ STORE OTP
        otpStore[cleanEmail] = {
            username: username.trim(),
            password: hashedPassword,
            otp
        };

        console.log("OTP STORE:", otpStore);

        // ✅ SEND EMAIL
        await transporter.sendMail({
            from: process.env.EMAIL,
            to: cleanEmail,
            subject: "OTP Verification",
            text: `Your OTP is ${otp}`
        });

        res.json({
            message: "OTP sent to email"
        });

    } catch (err) {

        console.error("Register error:", err);

        res.status(500).json({
            message: err.message
        });
    }
});


/* VERIFY OTP */
router.post("/verify-otp", async (req, res) => {
    try {

        const { email, otp } = req.body;

        // ✅ CLEAN EMAIL
        const cleanEmail = email.trim().toLowerCase();

        // ✅ FIND OTP
        const record = otpStore[cleanEmail];

        console.log("VERIFY RECORD:", record);

        if (!record) {
            return res.status(400).json({
                message: "OTP not found"
            });
        }

        // ✅ CHECK OTP
        if (record.otp !== String(otp).trim()) {
            return res.status(401).json({
                message: "Invalid OTP"
            });
        }

        // ✅ SAVE USER IN DATABASE
        await sql.query`
            INSERT INTO authusers (username, password, email)
            VALUES (
                ${record.username},
                ${record.password},
                ${cleanEmail}
            )
        `;

        // ✅ DELETE OTP AFTER SUCCESS
        delete otpStore[cleanEmail];

        res.json({
            message: "User created successfully"
        });

    } catch (err) {

        console.error("VERIFY ERROR:", err);

        res.status(500).json({
            message: err.message
        });
    }
});


/* LOGIN */
router.post("/login", async (req, res) => {
    try {

        const { username, password } = req.body;

        const result = await sql.query`
            SELECT * FROM authusers
            WHERE username=${username}
        `;

        const user = result.recordset[0];

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        // ✅ CHECK PASSWORD
        const match = await bcrypt.compare(
            password,
            user.password
        );

        if (!match) {
            return res.status(401).json({
                message: "Invalid password"
            });
        }

        // ✅ CREATE TOKEN
        const token = jwt.sign(
            {
                id: user.id,
                username: user.username
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1h"
            }
        );

        res.json({
            token,
            username: user.username
        });

    } catch (err) {

        console.error("LOGIN ERROR:", err);

        res.status(500).json({
            message: err.message
        });
    }
});

export default router;