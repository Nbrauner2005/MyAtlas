
import express from 'express';
import mongoose from 'mongoose';
import asyncHandler from 'express-async-handler';
import User from '../users/userModel.js';
import Destination from '../destinations/destinationModel.js';

const router = express.Router();

const validPriorities = ['low', 'medium', 'high'];

// Validate favourite input
function validateFavouriteFields(notes, priority) {
    if (
        notes !== undefined &&
        (typeof notes !== 'string' || notes.length > 500)
    ) {
        return 'Notes must be text containing no more than 500 characters.';
    }

    if (
        priority !== undefined &&
        !validPriorities.includes(priority)
    ) {
        return 'Priority must be low, medium or high.';
    }

    return null;
}

// Retrieve the authenticated user's favourites
router.get('/', asyncHandler(async (req, res) => {
    const user = await User.findById(req.user.id)
        .populate('favourites.destinationId');

    if (!user) {
        return res.status(404).json({
            message: 'User not found.'
        });
    }

    res.status(200).json(user.favourites);
}));

// Add a destination to favourites
router.post('/', asyncHandler(async (req, res) => {
    const { destinationId, notes, priority } = req.body || {};

    if (
        typeof destinationId !== 'string' ||
        !mongoose.isValidObjectId(destinationId)
    ) {
        return res.status(400).json({
            message: 'Invalid destination ID.'
        });
    }

    const validationError = validateFavouriteFields(
        notes,
        priority
    );

    if (validationError) {
        return res.status(400).json({
            message: validationError
        });
    }

    const destination = await Destination.findOne({
        _id: destinationId,
        userId: req.user.id
    });

    if (!destination) {
        return res.status(404).json({
            message: 'Destination not found.'
        });
    }

    const user = await User.findOneAndUpdate(
        {
            _id: req.user.id,
            'favourites.destinationId': {
                $ne: destinationId
            }
        },
        {
            $push: {
                favourites: {
                    destinationId,
                    notes: notes ?? '',
                    priority: priority ?? 'medium'
                }
            }
        },
        {
            returnDocument: 'after',
            runValidators: true
        }
    );

    if (!user) {
        const exists = await User.exists({
            _id: req.user.id
        });

        return res.status(exists ? 409 : 404).json({
            message: exists
                ? 'Destination is already in favourites.'
                : 'User not found.'
        });
    }

    res.status(201).json(
        user.favourites[user.favourites.length - 1]
    );
}));

// Update a favourite's notes or priority
router.put('/:id', asyncHandler(async (req, res) => {
    const { id } = req.params;
    const { notes, priority } = req.body || {};

    if (!mongoose.isValidObjectId(id)) {
        return res.status(400).json({
            message: 'Invalid favourite ID.'
        });
    }

    const validationError = validateFavouriteFields(
        notes,
        priority
    );

    if (validationError) {
        return res.status(400).json({
            message: validationError
        });
    }

    const updates = {};

    if (notes !== undefined) {
        updates['favourites.$.notes'] = notes.trim();
    }

    if (priority !== undefined) {
        updates['favourites.$.priority'] = priority;
    }

    if (Object.keys(updates).length === 0) {
        return res.status(400).json({
            message: 'No valid fields provided.'
        });
    }

    const user = await User.findOneAndUpdate(
        {
            _id: req.user.id,
            'favourites._id': id
        },
        {
            $set: updates
        },
        {
            returnDocument: 'after',
            runValidators: true
        }
    );

    if (!user) {
        return res.status(404).json({
            message: 'Favourite not found.'
        });
    }

    res.status(200).json(user.favourites.id(id));
}));

// Remove a favourite
router.delete('/:id', asyncHandler(async (req, res) => {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
        return res.status(400).json({
            message: 'Invalid favourite ID.'
        });
    }

    const user = await User.findOneAndUpdate(
        {
            _id: req.user.id,
            'favourites._id': id
        },
        {
            $pull: {
                favourites: { _id: id }
            }
        },
        {
            returnDocument: 'after'
        }
    );

    if (!user) {
        return res.status(404).json({
            message: 'Favourite not found.'
        });
    }

    res.status(200).json({
        message: 'Favourite successfully removed.'
    });
}));

export default router;
