const express = require("express");
const http = require("http");
const { Server } = require('socket.io'); 
const cors = require("cors");
const db = require('./src/config/db');

const enquetesRoutes = require('./src/routes/enquetesRoutes'); 

const app = express(); 
const server = http.createServer(app);

const io = new Server(server, {
    cors: {
        origin: "*", 
        methods: ["GET", "POST", "PUT", "DELETE"]
    }
});

app.use(cors());
app.use(express.json()); 
app.use((req, res, next) => {
    req.io = io;
    next();
});

app.get('/', (req, res) => {
    res.send('Servidor de Votação está ON!');
});

app.use('/api', enquetesRoutes);

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});