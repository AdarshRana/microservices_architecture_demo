require("dotenv").config();

const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");

const app = express();

app.use(cors());

app.use(express.json());

app.use("/api/auth", authRoutes);


const http = require("http");
const { Server } = require("socket.io");




const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",
  },
});

global.io = io;

io.on("connection", (socket) => {
  console.log("Frontend Connected:", socket.id);

  socket.on("disconnect", () => {
    console.log("Frontend Disconnected");
  });
});

server.listen(process.env.PORT, () => {
  console.log(
    `Auth Service Running On Port ${process.env.PORT}`
  );
});