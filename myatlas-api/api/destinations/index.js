
import express from 'express';
import Destination from './destinationModel.js';
import asyncHandler from 'express-async-handler';
import User from '../users/userModel.js';

const router = express.Router();

const allowedFields = [
    'name',
    'country',
    'description',
    'activities',
    'status',
    'dateArrived',
    'dateLeft',
    'rating',
    'imageUrl'
];

const validStatuses = [
    'visited',
    'planned',
    'wishlist'
];

// Extract permitted destination fields
function getAllowedFields(body = {}) {
    const fields = {};

    allowedFields.forEach(field => {
        if (Object.prototype.hasOwnProperty.call(body, field)) {
            fields[field] = body[field];
        }
    });

    return fields;
}

// Get all destinations
router.get('/', asyncHandler(async (req, res) => {
    const filter = {
        userId: req.user.id
    };

    const { status, country } = req.query;

    if (status !== undefined) {
        if (
            typeof status !== 'string' ||
            !validStatuses.includes(status)
        ) {
            return res.status(400).json({
                message: 'Invalid travel status.'
            });
        }

        filter.status = status;
    }

    if (country !== undefined) {
        if (
            typeof country !== 'string' ||
            !country.trim()
        ) {
            return res.status(400).json({
                message: 'Invalid country filter.'
            });
        }

        filter.country = country.trim();
    }

    const destinations = await Destination.find(filter)
        .sort({ createdAt: -1 });

    res.status(200).json(destinations);
}));

// Get a destination by ID
router.get('/:id', asyncHandler(async (req, res) => {
    const destination = await Destination.findOne({
        _id: req.params.id,
        userId: req.user.id
    });

    if (!destination) {
        return res.status(404).json({
            message: 'Destination not found.'
        });
    }

    res.status(200).json(destination);
}));

// Create a new destination
router.post('/', asyncHandler(async (req, res) => {
    const fields = getAllowedFields(req.body || {});

    const destination = await Destination.create({
        ...fields,
        userId: req.user.id
    });

    res.status(201).json(destination);
}));

// Update an existing destination
router.put('/:id', asyncHandler(async (req, res) => {
    const destination = await Destination.findOne({
        _id: req.params.id,
        userId: req.user.id
    });

    if (!destination) {
        return res.status(404).json({
            message: 'Destination not found.'
        });
    }

    const fields = getAllowedFields(req.body || {});

    if (Object.keys(fields).length === 0) {
        return res.status(400).json({
            message: 'No valid fields provided.'
        });
    }

    Object.assign(destination, fields);

    await destination.save();

    res.status(200).json(destination);
}));

// Delete an existing destination
router.delete('/:id', asyncHandler(async (req, res) => {
    const destination = await Destination.findOneAndDelete({
        _id: req.params.id,
        userId: req.user.id
    });

    if (!destination) {
        return res.status(404).json({
            message: 'Destination not found.'
        });
    }

    // Remove associated favourite references
    await User.updateOne(
        { _id: req.user.id },
        {
            $pull: {
                favourites: {
                    destinationId: destination._id
                }
            }
        }
    );

    res.status(200).json({
        message: 'Destination successfully deleted.'
    });
}));

export default router;
