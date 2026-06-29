import dotenv from"dotenv";
dotenv.config();



import express from "express";
import cors from "cors";

import { connectDB, sql } from "./dbconfig.js";
import authRoutes from "./auth.js";
import { verifyToken } from "./authMiddleware.js";


// AUTH ROUTES

const app = express();

app.use(cors());
app.use(express.json());

app.use("/auth", authRoutes);

// CREATE USER
app.get("/users", verifyToken, async (req, res) => {
    try {
        const result = await sql.query( "SELECT * FROM authusers");
        res.json(result.recordset);
    } catch (err) {
        res.status(500).json(err);
    }
});

/* CREATE USER (PROTECTED) */
app.post("/users", verifyToken, async (req, res) => {
    try {
        const { username, password, age, email } = req.body;

        await sql.query`
            INSERT INTO authusers (username, password, age, email)
            VALUES (${username}, ${password}, ${age}, ${email})
        `;

        res.json({ message: "User created" });

    } catch (err) {
        res.status(500).json(err);
    }
});

/* UPDATE USER (PROTECTED) */
app.put("/users/:id", verifyToken, async (req, res) => {
    try {
        const { id } = req.params;
        const { username, password, age, email } = req.body;

        await sql.query`
            UPDATE authusers
            SET username=${username},
                password=${password},
                age=${age},
                email=${email}
            WHERE id=${id}
        `;

        res.json({ message: "User updated" });

    } catch (err) {
        res.status(500).json(err);
    }
});

/* DELETE USER (PROTECTED) */
app.delete("/users/:id", verifyToken, async (req, res) => {
    try {
        const { id } = req.params;

        await sql.query`
            DELETE FROM authusers WHERE id=${id}
        `;

        res.json({ message: "User deleted" });

    } catch (err) {
        res.status(500).json(err);
    }
});

const startServer = async () => {
    try {
        await connectDB();
        const PORT = process.env.PORT || 5000;
        app.listen(PORT, () => {
            console.log(`server is running on ${PORT}`);
        });
    } catch (err) {
        console.error("Failed to start server:", err);
        process.exit(1);
    }
};

startServer();