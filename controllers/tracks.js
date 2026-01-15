const express = require("express");
const mongoose = require("mongoose");
const Track = require("../models/Track");

const router = express.Router();

// POST /tracks -> create (201)
router.post("/", async (req, res) => {
  try {
    const { title, artist } = req.body;
    const createdTrack = await Track.create({ title, artist });
    return res.status(201).json(createdTrack);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

// GET /tracks -> index (200)
router.get("/", async (req, res) => {
  try {
    const tracks = await Track.find().sort({ createdAt: -1 });
    return res.status(200).json(tracks);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

// GET /tracks/:id -> show (200)
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(500).json({ error: "Invalid track id" });
    }

    const track = await Track.findById(id);
    return res.status(200).json(track); // si no existe, devuelve null (ok para este lab)
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

// PUT /tracks/:id -> update (200)
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(500).json({ error: "Invalid track id" });
    }

    const { title, artist } = req.body;

    const updatedTrack = await Track.findByIdAndUpdate(
      id,
      { title, artist },
      { new: true, runValidators: true }
    );

    return res.status(200).json(updatedTrack);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

// DELETE /tracks/:id -> delete (200)
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(500).json({ error: "Invalid track id" });
    }

    const deletedTrack = await Track.findByIdAndDelete(id);
    return res.status(200).json(deletedTrack);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

module.exports = router;
