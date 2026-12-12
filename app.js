const express = require("express");
const app = express();
var cors = require("cors");

const router = express.Router();

const bodyParser = require("body-parser");
const Song = require("./models/songs");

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

router.post("/songs", async function (req, res) {
    try {
        const song = new Song(req.body);
        await song.save();
        res.status(202).json(song)
        console.log(song)

    } catch (err) {
        res.status(400).send(err);
    }
});

app.use("/api", router);
app.listen(3000);
