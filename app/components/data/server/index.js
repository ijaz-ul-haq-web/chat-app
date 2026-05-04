const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");
const mysql = require("mysql2");
const { text } = require("stream/consumers");

const app = express();
app.use(cors());

const server = http.createServer(app);

const io = new Server(server, {
    cors: { origin: "*" },
});

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "hassan600729",
    database: "chat_app",
});

db.connect((err) => {
    if (err) throw err;
    console.log("MySQL connected");
});

io.on("connection", (socket) => {
    console.log("user connected");

    socket.on("join", (username) => {
        socket.join(username);
        console.log(`User ${username} joined room: ${username}`);
    });

    socket.on("send_message", (data) => {
        const sql = `INSERT INTO messages (text, sender, receiver, time) VALUES (?, ?, ?, ?)`;
        db.query(sql, [
            data.text, data.sender, data.receiver, data.time],
            (err) => {
                if (err) console.error("DB Error:", err);
            });

        socket.to(data.receiver).emit("receive_message", data);
        });

    // socket.on("disconnect", () => {
    //     console.log("user disconnected");
    // });
});

server.listen(5000, () => {
    console.log("Server is running on port 5000");
});
