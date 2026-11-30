let express = require('express');
let router = express.Router();
let Workout = require('../models/workout');

// Read - displays all workouts
router.get('/', async (req, res, next) => {
    try {
        const Workoutlist = await Workout.find();

        let totalMinutes = 0;

        for (let i = 0; i < Workoutlist.length; i++) {
            totalMinutes = totalMinutes + Workoutlist[i].duration;
        }

        res.render('Workouts/list', {
            title: 'Workouts',
            Workoutlist: Workoutlist,
            totalWorkouts: Workoutlist.length,
            totalMinutes: totalMinutes
        });
    }
    catch (err) {
        next(err);
    }
});

// Create - displays the add workout form
router.get('/add', (req, res, next) => {
    res.render('Workouts/add', {
        title: 'Add Workout'
    });
});

// Create - saves a new workout
router.post('/add', async (req, res, next) => {
    try {
        let newWorkout = new Workout({
            name: req.body.name,
            type: req.body.type,
            date: req.body.date,
            duration: req.body.duration,
            notes: req.body.notes
        });

        await newWorkout.save();

        res.redirect('/workouts');
    }
    catch (err) {
        next(err);
    }
});

// Update - displays the edit workout form
router.get('/edit/:id', async (req, res, next) => {
    try {
        let id = req.params.id;

        let workout = await Workout.findById(id);

        if (!workout) {
            return res.status(404).send('Workout not found');
        }

        res.render('Workouts/edit', {
            title: 'Edit Workout',
            workout: workout
        });
    }
    catch (err) {
        next(err);
    }
});

// Update - saves changes to a workout
router.post('/edit/:id', async (req, res, next) => {
    try {
        let id = req.params.id;

        let workout = await Workout.findById(id);

        if (!workout) {
            return res.status(404).send('Workout not found');
        }

        workout.name = req.body.name;
        workout.type = req.body.type;
        workout.date = req.body.date;
        workout.duration = req.body.duration;
        workout.notes = req.body.notes;

        await workout.save();

        res.redirect('/workouts');
    }
    catch (err) {
        next(err);
    }
});

// Delete - removes a selected workout
router.post('/delete/:id', async (req, res, next) => {
    try {
        let id = req.params.id;

        let result = await Workout.deleteOne({
            _id: id
        });

        if (result.deletedCount === 0) {
            return res.status(404).send('Workout not found');
        }

        res.redirect('/workouts');
    }
    catch (err) {
        next(err);
    }
});

module.exports = router;