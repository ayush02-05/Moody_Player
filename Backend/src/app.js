require("dotenv").config();
const express = require("express");
const SongRoute = require("./routes/song.routes");
const cors = require("cors");

const app = express(); //created a server

app.use(cors());
app.use(express.json());
app.use("/", SongRoute);

module.exports = app;
