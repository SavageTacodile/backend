require("dotenv").config();
const express = require("express");
const app = express();
var cors = require("cors");
const bodyParser = require("body-parser");
const jwt = require("jwt-simple");
const User = require("./models/users");

const router = express.Router();

const bodyParser = require("body-parser");
const Song = require("./models/songs");

const secret = "supersecret";

router.post("/user", async (req, res) => {
  if (!req.body.username || !req.body.password) {
    res.status(400).json({ error: "Missing username or password" });
  }

  const newUser = await new User({
    username: req.body.username,
    password: req.body.password,
    status: req.body.status,
  });
  try {
    await newUser.save();
    res.status(201);
  } catch (err) {
    res.status(400).send(err);
  }
});

app.use(bodyParser.json());
app.use(cors());

router.get("/songs", async function (req, res) {
  let query = {};
  if (req.query.genre) {
    query = { genre: req.query.genre };
  }

  try {
    const songs = await Song.find(query);
    res.json(songs);
  } catch (err) {
    res.status(400).send(err);
  }
});

router.get("/songs/:id", async (req, res) => {
  try {
    const song = await Song.findById(req.params.id);
    res.json(song);
  } catch (err) {
    res.status(400).send(err);
  }
});

router.post("/songs", async function (req, res) {
  try {
    const song = new Song(req.body);
    await song.save();
    res.status(202).json(song);
    console.log(song);
  } catch (err) {
    res.status(400).send(err);
  }
});

router.put("/songs/:id", async (req, res) => {
  try {
    const song = req.body;
    await Song.updateOne({ _id: req.params.id }, song);
    console.log(song);
    res.sendStatus(204);
  } catch (err) {
    res.status(400).send(err);
  }
});

router.delete("/songs/:id", async (req, res) => {
  try {
    const song = await Song.findById(req.params.id);
    console.log(song);
    await Song.deleteOne({ _id: song._id });
    res.sendStatus(204);
  } catch (err) {
    res.status(400).send(err);
  }
});

//app.use("/api", router);
//app.listen(3000);
