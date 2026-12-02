import mongoose from 'mongoose';

const Schema = mongoose.Schema;

const DestinationSchema = new Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    country: {
        type: String,
        required: true,
        trim: true
    },
    description: {
        type: String,
        trim: true
    },
    activities: {
        type: [String],
        default: []
    },
    status: {
        type: String,
        enum: ['visited', 'planned', 'wishlist'],
        default: 'wishlist'
    },
    dateArrived: {
        type: Date,
        validate: {
            validator: function (value) {
                return !value ||
                this.status !== 'visited' ||
                value <= new Date();
            },
            message: 'Visited destinations cannot have a future arrival date'
        }
    },
    dateLeft: {
        type: Date,
        validate: {
            validator: function (value) {
                return !value ||
                !this.dateArrived ||
                value >= this.dateArrived;
            },
            message: 'Departure date cannot be before arrival date'
        }
    },
    rating: {
        type: Number,
        min: 1,
        max: 5,
        validate: {
            validator: function (value) {
                return value == null || this.status === 'visited';
            },
            message: 'Only visited destinations can have a rating.'
        }
    },
    imageUrl: {
        type: String
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
        index: true
    },
}, {
    timestamps: true
});

// Cross-field validation
DestinationSchema.pre('validate', function () {
    if (this.dateArrived && this.dateLeft &&
        this.dateLeft < this.dateArrived) {
            this.invalidate(
                'dateLeft',
                'Departure date cannot be before arrival date.'
            );
        }

        if (this.status === 'visited' && this.dateArrived &&
            this.dateArrived > new Date()) {
                this.invalidate(
                    'dateArrived',
                    'Visited destinations cannot have a future arrival date.'
                );
            }

            if (this.rating != null && this.status !== 'visited') {
                this.invalidate(
                    'rating',
                    'Only visited destinations can have a rating.'
                );
            }
});

export default mongoose.model('Destination', DestinationSchema);