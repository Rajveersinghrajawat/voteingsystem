const { Server } = require('socket.io');

let io;

const connectSocket = (server) => {

    io = new Server(server, {

        cors: {
            origin: '*'
        }

    });

    io.on('connection', (socket) => {

        console.log('New User Connected:', socket.id);

        socket.on('disconnect', () => {

            console.log('User Disconnected:', socket.id);

        });

    });

};

const getIO = () => {

    if (!io) {

        throw new Error('Socket.io not initialized');

    }

    return io;

};

module.exports = {
    connectSocket,
    getIO
};