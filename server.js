require("dotenv").config();

const express = require("express");
const app = express();

const mongoose = require("mongoose");
const cors = require("cors");
const logger = require("morgan");


const tracksRouter = require("./controllers/tracks");

app.use(cors());
app.use(express.json());
app.use(logger("dev"));

app.get("/ping", (req, res) => res.send("pong"));
app.use("/tracks", tracksRouter);

mongoose.connect(process.env.MONGODB_URI);
mongoose.connection.on("connected", () => {
  console.log(`Connected to MongoDB ${mongoose.connection.name}.`);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✅ The express app is ready on port ${PORT}!`);
});
