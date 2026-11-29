let createError = require('http-errors');
let express = require('express');
let path = require('path');
let cookieParser = require('cookie-parser');
let logger = require('morgan');

let indexRouter = require('../routes/index');

let app = express();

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

// Connects the home page route
app.use('/', indexRouter);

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