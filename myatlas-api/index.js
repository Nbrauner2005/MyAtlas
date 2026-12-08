
import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './db/index.js';
import destinationsRouter from './api/destinations/index.js';
import usersRouter from './api/users/index.js';
import authenticate from './authenticate/index.js';
import favouritesRouter from './api/favourites/index.js';

dotenv.config();

const app = express();
const port = process.env.PORT || 8080;

// Middleware
app.use(cors());
app.use(express.json());

// API routes
app.use('/api/destinations', authenticate, destinationsRouter);
app.use('/api/users', usersRouter);
app.use('/api/favourites', authenticate, favouritesRouter);

// Welcome endpoint
app.get('/', (req, res) => {
    res.status(200).json({
        message: 'Welcome to the MyAtlas API'
    });
});

// Handle unknown endpoints
app.use((req, res) => {
    res.status(404).json({
        message: 'API endpoint not found.'
    });
});

// Global error handling middleware
app.use((err, req, res, next) => {
    if (res.headersSent) {
        return next(err);
    }

    if (err.type === 'entity.parse.failed') {
        return res.status(400).json({
            message: 'Invalid JSON request body.'
        });
    }

    if (err.type === 'entity.too.large') {
        return res.status(413).json({
            message: 'Request body is too large.'
        });
    }

    if (err.name === 'ValidationError') {
        return res.status(400).json({
            message: err.message
        });
    }

    if (err.name === 'CastError') {
        return res.status(400).json({
            message: 'Invalid ID or field value.'
        });
    }

    console.error(err);

    return res.status(500).json({
        message: 'Internal server error.'
    });
});

// Connect to the database before starting the server
async function startServer() {
    if (!process.env.MONGO_DB || !process.env.JWT_SECRET) {
        console.error('Required environment variables are missing.');
        process.exit(1);
    }

    await connectDB();

    app.listen(port, () => {
        console.log(`MyAtlas API running on port ${port}`);
    });
}

startServer();
