const express = require("express");
const http = require("http");
const path = require("path");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static(path.resolve("./public")));

const messages = [];

app.get("/messages", (req, res) => {
  //   res.sendFile("/public/index.html");
  res.send(messages);
});

io.on("connection", (socket) => {
  console.log("New socket connected-", socket.id);

  socket.on("user-message", (message) => {
    // console.log("IO DATA -", io.sockets.sockets);
    // console.log(
    //   "SOCKET DATA -",
    //   Array.from(io.sockets.sockets, ([key, value]) => key)
    // );
    console.log("Recived on server-", message);
    io.emit("server-message", message);
    messages.push(message);
  });
});

server.listen(9000, () => {
  console.log("Server connected on PORT 9000");
});
