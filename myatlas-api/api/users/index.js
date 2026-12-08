
import express from 'express';
import User from './userModel.js';
import asyncHandler from 'express-async-handler';
import jwt from 'jsonwebtoken';

const router = express.Router();

router.post('/', asyncHandler(async (req, res) => {
    const { username, password } = req.body || {};

    if (
        typeof username !== 'string' ||
        typeof password !== 'string' ||
        !username.trim() ||
        !password
    ) {
        return res.status(400).json({
            success: false,
            message: 'Username and password are required.'
        });
    }

    if (Buffer.byteLength(password, 'utf8') > 72) {
        return res.status(400).json({
            success: false,
            message: 'Password cannot exceed 72 bytes.'
        });
    }

    if (req.query.action === 'register') {
        await registerUser(req, res);
    } else if (req.query.action === 'authenticate') {
        await authenticateUser(req, res);
    } else {
        return res.status(400).json({
            success: false,
            message: 'Invalid authentication action.'
        });
    }
}));

async function registerUser(req, res) {
    const username = req.body.username.trim().toLowerCase();
    const password = req.body.password;

    if (username.length < 3 || username.length > 50) {
        return res.status(400).json({
            success: false,
            message: 'Username must contain between 3 and 50 characters.'
        });
    }

    if (password.length < 8) {
        return res.status(400).json({
            success: false,
            message: 'Password must contain at least 8 characters.'
        });
    }

    const existingUser = await User.findOne({ username });

    if (existingUser) {
        return res.status(409).json({
            success: false,
            message: 'Username already exists.'
        });
    }

    try {
        await User.create({ username, password });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: 'Username already exists.'
            });
        }

        throw error;
    }

    return res.status(201).json({
        success: true,
        message: 'User successfully registered.'
    });
}

async function authenticateUser(req, res) {
    const username = req.body.username.trim().toLowerCase();
    const password = req.body.password;

    const user = await User.findOne({ username })
        .select('+password');

    if (!user || !(await user.comparePassword(password))) {
        return res.status(401).json({
            success: false,
            message: 'Invalid username or password.'
        });
    }

    const token = jwt.sign(
        {
            id: user._id.toString(),
            username: user.username
        },
        process.env.JWT_SECRET,
        {
            expiresIn: '24h',
            algorithm: 'HS256'
        }
    );

    return res.status(200).json({
        success: true,
        message: 'Authentication successful.',
        token,
        username: user.username
    });
}

export default router;
