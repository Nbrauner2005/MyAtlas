import express from 'express';
import Destination from './destinationModel.js';
import asyncHandler from 'express-async-handler';
import User from '../users/userModel.js';

const router = express.Router();

// Get all destinations
router.get('/', asyncHandler(async (req, res) => {
    const filter = {
        userId: req.user.id
    };

    if (req.query.status) {
        filter.status = req.query.status;
    }

    if (req.query.country) {
        filter.country = req.query.country;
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
    })

    if (!destination) {
        return res.status(404).json({
            message: 'Destination not found'
        });
    }

    res.status(200).json(destination);
}));

// Create a new destination
router.post('/', asyncHandler(async (req, res) => {
    const destination = await Destination.create({
        ...req.body,
        userId: req.user.id
    });

    res.status(201).json(destination);
}));

// Update an existing destination
router.put('/:id', asyncHandler(async (req, res) => {
    const destination = await Destination.findOne({
        _id: req.params.id,
        userId: req.user.id
    })

    if (!destination) {
        return res.status(404).json({
            message: 'Destination not found'
        });
    }

    const allowedFields = [
        'name', 'country', 'description',
        'activities', 'status', 'dateArrived',
        'dateLeft', 'rating', 'imageUrl'
    ];

    allowedFields.forEach(field => {
        if (Object.prototype.hasOwnProperty.call(req.body, field)) {
            destination[field] = req.body[field];
        }
    });

    await destination.save();

    res.status(200).json(destination);
}));

// Delete an existing destination
router.delete('/:id', asyncHandler(async (req, res) => {
    const destination = await Destination.findByIdAndDelete({
        _id: req.params.id,
        userId: req.user.id
    })

    if (!destination) {
        return res.status(404).json({
            message: 'Destination not found'
        });
    }

    // Remove associated favourite references
await User.updateOne(
    { _id: req.user.id },
    {
        $pull: {
            favourites: {
                destinationId: req.params.id
            }
        }
    }
);

    res.status(200).json({
        message: 'Destination successfully deleted'
    });
}));

export default router;