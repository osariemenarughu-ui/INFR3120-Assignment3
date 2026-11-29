

// Loads the application and required modules
var app = require('./config/app');
var debug = require('debug')('webproject:server');
var http = require('http');

// Gets the port
var port = normalizePort(
    process.env.PORT || '3000'
);

app.set('port', port);

// Creates the HTTP server
var server = http.createServer(app);

// Starts the server
server.listen(port);

server.on('error', onError);
server.on('listening', onListening);

// Normalizes the port
function normalizePort(val) {

    var port = parseInt(val, 10);

    if (isNaN(port)) {
        return val;
    }

    if (port >= 0) {
        return port;
    }

    return false;
}

// Handles server errors
function onError(error) {

    if (error.syscall !== 'listen') {
        throw error;
    }

    var bind = typeof port === 'string'
        ? 'Pipe ' + port
        : 'Port ' + port;

    switch (error.code) {

        case 'EACCES':
            console.error(
                bind + ' requires elevated privileges'
            );
            process.exit(1);
            break;

        case 'EADDRINUSE':
            console.error(
                bind + ' is already in use'
            );
            process.exit(1);
            break;

        default:
            throw error;
    }
}

// Runs when the server starts
function onListening() {

    var addr = server.address();

    var bind = typeof addr === 'string'
        ? 'pipe ' + addr
        : 'port ' + addr.port;

    debug('Listening on ' + bind);

    console.log(
        'Server running on port ' + port
    );
}