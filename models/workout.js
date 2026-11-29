const mongoose = require('mongoose');

// Defines the workout schema

let workoutModel = mongoose.Schema({

    name: {
        type: String,
        required: true
    },

    type: {
        type: String,
        required: true
    },

    date: {
        type: String,
        required: true
    },

    duration: {
        type: Number,
        required: true,
        min: 1
    },

    notes: String

},

{
    collection: 'workouts'
});

// Exports the workout model

module.exports = mongoose.model(
    'Workout',
    workoutModel
);