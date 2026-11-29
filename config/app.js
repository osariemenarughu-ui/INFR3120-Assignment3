let createError = require('http-errors');
let express = require('express');
let path = require('path');
let cookieParser = require('cookie-parser');
let logger = require('morgan');
let mongoose = require('mongoose');

// Loads the application routes

let indexRouter = require('../routes/index');
let workoutRouter = require('../routes/workout');

// Loads the database configuration

let DB = require('./db');

let app = express();

// Checks the database configuration

if (!DB.URI) {
    throw new Error('MongoDB connection string is missing');
}

// Connects to MongoDB

mongoose.connect(DB.URI).catch(function() {
    console.error('Unable to connect to MongoDB');
    process.exit(1);
});

let mongoDB = mongoose.connection;

mongoDB.on('error', function() {
    console.log('Database connection error');
});

mongoDB.once('open', function() {
    console.log('Connected to MongoDB Atlas');
});

// Sets up the EJS views

app.set('views', path.join(__dirname, '../views'));
app.set('view engine', 'ejs');

// Sets up middleware

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

// Makes public files available

app.use(express.static(
    path.join(__dirname, '../public')
));

// Makes Bootstrap available

app.use('/bootstrap', express.static(
    path.join(__dirname, '../node_modules/bootstrap')
));

// Connects the application routes

app.use('/', indexRouter);
app.use('/workouts', workoutRouter);

// Handles missing pages

app.use(function(req, res, next) {
    next(createError(404));
});

// Displays the error page

app.use(function(err, req, res, next) {

    res.locals.message = err.message;

    res.locals.error =
        req.app.get('env') === 'development'
        ? err : {};

    res.status(err.status || 500);

    res.render('error', {
        title: 'Error'
    });

});

module.exports = app;