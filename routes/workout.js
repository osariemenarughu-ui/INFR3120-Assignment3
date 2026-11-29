let express = require('express');
let router = express.Router();

let Workout = require('../models/workout');

// Retrieves all workouts from the database

router.get('/', async (req, res, next) => {

    try {

        const Workoutlist = await Workout.find();

        let totalMinutes = 0;

        // Calculates total training minutes

        for (let i = 0; i < Workoutlist.length; i++) {

            totalMinutes =
                totalMinutes + Workoutlist[i].duration;

        }

        // Displays the workout directory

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

module.exports = router;