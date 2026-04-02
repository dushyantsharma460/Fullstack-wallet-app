const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const { JWT_SECRET } = require("../config");
const zod = require("zod");
const bcrypt = require("bcrypt");

const { User, Account } = require("../db");
const authMiddleware = require("../middleware/authmiddleware");

const signupSchema = zod.object({
    name: zod.string(),
    username: zod.string().email(),
    password: zod.string().min(8)
});

// Signup
router.post("/signup", async (req, res) => {
    try {
        const { name, username, password } = req.body;

        const result = signupSchema.safeParse({ name, username, password });

        if (!result.success) {
            return res.status(400).json({
                msg: "Invalid input"
            });
        }

        const existingUser = await User.findOne({ username });

        if (existingUser) {
            return res.status(409).json({
                msg: "Username already exists"
            });
        }

        // const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            name,
            username,
            // password: hashedPassword
            password
        });

        await Account.create({
            userId: user._id,
            balance: Math.floor(1 + Math.random() * 1000)
        });

        const token = jwt.sign(
            { userId: user._id },
            JWT_SECRET,
            { expiresIn: "7d" }
        );

        return res.status(201).json({
            msg: "User created",
            token,
            userId: user._id
        });

    } catch (err) {
        return res.status(500).json({
            msg: "Server error"
        });
    }
});

// Signin
router.post("/signin", async (req, res) => {
    const { username, password } = req.body;

    const user = await User.findOne({ username });

    if (!user) {
        return res.json({
            msg: "User not found"
        });
    }

    // const isMatch = await bcrypt.compare(password, user.password);
    const isMatch = password === user.password

    if (!isMatch) {
        return res.json({
            msg: "Incorrect password"
        });
    }

    const token = jwt.sign(
        { userId: user._id },
        JWT_SECRET
    );

    return res.json({
        msg: "Login successful",
        token,
        userId: user._id
    });
});

// Update
const updateSchema = zod.object({
    name: zod.string().optional(),
    password: zod.string().min(8).optional()
});

router.put("/update", authMiddleware, async (req, res) => {
    const result = updateSchema.safeParse(req.body);

    if (!result.success) {
        return res.json({
            msg: "Invalid input"
        });
    }

    await User.findByIdAndUpdate(req.userId, result.data);

    return res.json({
        msg: "User updated"
    });
});

// Get users
router.get("/users", authMiddleware, async (req, res) => {
    const filter = req.query.filter || "";

    const users = await User.find({
        name: {
            $regex: filter,
            $options: "i"
        }
    }).select("-password").limit(10);

    res.json({
        users
    });
});

router.get("/me", authMiddleware, async (req, res) => {
    const user = await User.findById(req.userId);

    res.json({
        name: user.name,
        username: user.username
    });
});

module.exports = router;