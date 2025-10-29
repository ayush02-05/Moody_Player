const { default: mongoose } = require("mongoose");

const SongSchema = mongoose.Schema({
  title: String,
  artist: String,
  Song: String,
  album: String,
  mood: String,
});

const SongModel = mongoose.model("Song", SongSchema);

module.exports = SongModel;
