const mongoose = require("mongoose");
mongoose.connect(
  "mongodb+srv://savageflamingo_db_user:Mod6Tutorial@cluster0.tchboa2.mongodb.net/songsdb",
);

module.exports = mongoose;
