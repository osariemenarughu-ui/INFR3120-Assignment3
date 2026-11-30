let createError = require('http-errors');
let express = require('express');
let path = require('path');
let cookieParser = require('cookie-parser');
let logger = require('morgan');
let mongoose = require('mongoose');

// loads the application routes

let indexRouter = require('../routes/index');
let workoutRouter = require('../routes/workout');

// loads the database configuration

let DB = require('./db');

let app = express();

// checks the database configuration

if (!DB.URI) {
    throw new Error('MongoDB connection string is missing');
}

// connects to MongoDB

mongoose.connect(DB.URI).catch(function(err) {
    console.error('MongoDB error type:', err.name);
    console.error('MongoDB error code:', err.code);
    console.error('MongoDB error message:', err.message);
    process.exit(1);
});


let mongoDB = mongoose.connection;

mongoDB.on('error', function() {
    console.log('Database connection error');
});

mongoDB.once('open', function() {
    console.log('Connected to MongoDB Atlas');
});

// sets up the EJS views

app.set('views', path.join(__dirname, '../views'));
app.set('view engine', 'ejs');

// sets up middleware

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

// makes public files available

app.use(express.static(
    path.join(__dirname, '../public')
));

// makes Bootstrap available

app.use('/bootstrap', express.static(
    path.join(__dirname, '../node_modules/bootstrap')
));

// connects the application routes

app.use('/', indexRouter);
app.use('/workouts', workoutRouter);

// handles missing pages

app.use(function(req, res, next) {
    next(createError(404));
});

// displays the error page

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