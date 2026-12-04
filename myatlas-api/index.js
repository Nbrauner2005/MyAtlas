import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './db/index.js';
import destinationsRouter from './api/destinations/index.js';
import usersRouter from './api/users/index.js';
import authenticate from './authenticate/index.js';
import favouritesRouter from './api/favourites/index.js';

dotenv.config();
connectDB();

const app = express();
const port = process.env.PORT || 8080;

// Middleware
app.use(cors());
app.use(express.json());
app.use('/api/destinations', authenticate, destinationsRouter);
app.use('/api/users', usersRouter);
app.use('/api/favourites', authenticate, favouritesRouter);

// Welcome endpoint
app.get('/', (req, res) => {
    res.status(200).json({
        message: 'Welcome to the MyAtlas API'
    });
});

// Global error handling middleware
app.use((err, req, res, next) => {
    if (err.name === 'ValidationError') {
        return res.status(400).json({
            message: err.message
        });
    }

    if (err.name === 'CastError') {
        return res.status(400).json({
            message: 'Invalid destination Id or field value'
        });
    }

    console.error(err);

    res.status(500).json({
        message: 'Internal server error'
    });
});

// Start server
app.listen(port, () => {
    console.log(`MyAtlas API running on port ${port}`);
});