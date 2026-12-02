import express from 'express';
import User from './userModel.js';
import asyncHandler from 'express-async-handler';
import jwt from 'jsonwebtoken';

const router = express.Router();

router.post('/', asyncHandler(async (req, res) => {
    const { username, password } = req.body;

    if (typeof username !== 'string' ||
        typeof password !== 'string' ||
        !username.trim() || !password) {
            return res.status(400).json({
                success: false,
                message: 'Username and password are required.'
            });
        }

        if (req.query.action === 'register') {
            await registerUser(req, res);
        } else if (req.query.action === 'authenticate') {
            await authenticateUser(req,res);
        } else {
            res.status(400).json({
                success: false,
                message: 'Invalid authentication action.'
            });
        }
}));

async function registerUser(req, res) {
    const username = req.body.username.trim().toLowerCase();
    const password = req.body.password;

    const existingUser = await User.findOne({ username });

    if (existingUser) {
        return res.status(409).json({
            success: false,
            message: 'Username already exists.'
        });
    }

    await User.create({ username, password });

    res.status(201).json({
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

    res.status(200).json({
        success: true,
        message: 'Authentication successful.',
        token,
        username: user.username
    });
}

export default router;