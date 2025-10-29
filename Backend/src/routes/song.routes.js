// api formation

const express = require("express");
const multer = require("multer");
const uploadfile = require("../service/storage.services");
const SongModel = require("../models/Song.model");
const router = express.Router();

const upload = multer({ storage: multer.memoryStorage() });

router.post("/songs", upload.single("album"), async (req, res) => {
  console.log(req.body);
  console.log(req.file);
  const filedata = await uploadfile(req.file);
  console.log(filedata.url);
  const song = await SongModel.create({
    title: req.body.title,
    artist: req.body.artist,
    album: filedata.url,
    mood: req.body.mood,
  });

  res.send({ message: "Successfull", song: song });
});

router.get("/songs", async (req, res) => {
  const { mood } = req.query;
  const songs = await SongModel.find({
    mood: mood,
  });
  res.status(200).json({
    message: "fetched successfully ",
    songs: songs,
  });
});

router.patch("/songs/:id", upload.single("title"), async (req, res) => {
  let songid = req.params.id;
  let { title } = req.body;
  console.log(title);

  let song = await SongModel.findByIdAndUpdate(
    { _id: songid },
    {
      mood: title,
    },
    {
      new: true,
    }
  );

  res.json({
    message: "Updated Successfully ",
    song: song,
  });
});

router.patch("/songs/:id", upload.single("album"), async (req, res) => {
  let album = req.file;
  let songid = req.params.id;

  const filedata = await uploadfile(req.file);
  console.log(filedata);

  const song = await SongModel.findByIdAndUpdate(
    songid,
    {
      album: filedata.url,
    },
    {
      new: true,
    }
  );

  res.json({
    message: "Updated Successfully",
    song: song,
  });
});

module.exports = router;
