const express = require('express');
const cors = require('cors');
const http = require('http');   
const { Conneaction } = require('./App/DB/Conneaction');
const { AuthRoutes } = require('./App/Routes/AuthRoutes');
const { PostRoutes } = require('./App/Routes/PostRoutes');
const { connectSocket } = require('./App/Socket/socket');
require('dotenv').config();
const app = express();
app.use(express.json());
app.use(cors());

const server = http.createServer(app);


connectSocket(server);

app.get('/', (req, res) => {
    res.send("Server Start")
})

app.use('/api/auth', AuthRoutes);
app.use('/api/post', PostRoutes);

Conneaction();

const PORT = process.env.PORT;
server.listen(PORT, () => {
    console.log(`Server Conneaction http://localhost:${PORT}/`)
})
