const express = require("express");
const router = express.Router();
const Track = require("../models/track");
const fetchTrackData = require("../utils/itunes");

// POST /tracks - Create a track
router.post("/", async (req, res) => {
  try {
    // If coverArtUrl or soundClipUrl are not provided, fetch from iTunes
    if (!req.body.coverArtUrl || !req.body.soundClipUrl) {
      const itunesData = await fetchTrackData(req.body.title, req.body.artist);
      if (!req.body.coverArtUrl && itunesData.coverArtUrl) {
        req.body.coverArtUrl = itunesData.coverArtUrl;
      }
      if (!req.body.soundClipUrl && itunesData.soundClipUrl) {
        req.body.soundClipUrl = itunesData.soundClipUrl;
      }
    }
    const track = await Track.create(req.body);
    res.status(201).json(track);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET /tracks - List all tracks
router.get("/", async (req, res) => {
  try {
    const tracks = await Track.find({});
    res.status(200).json(tracks);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET /tracks/:id - Get a single track
router.get("/:id", async (req, res) => {
  try {
    const track = await Track.findById(req.params.id);
    res.status(200).json(track);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PUT /tracks/:id - Update a track
router.put("/:id", async (req, res) => {
  try {
    // If title or artist changed, re-fetch from iTunes for missing URLs
    if (!req.body.coverArtUrl || !req.body.soundClipUrl) {
      const title = req.body.title;
      const artist = req.body.artist;
      if (title && artist) {
        const itunesData = await fetchTrackData(title, artist);
        if (!req.body.coverArtUrl && itunesData.coverArtUrl) {
          req.body.coverArtUrl = itunesData.coverArtUrl;
        }
        if (!req.body.soundClipUrl && itunesData.soundClipUrl) {
          req.body.soundClipUrl = itunesData.soundClipUrl;
        }
      }
    }
    const track = await Track.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.status(200).json(track);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE /tracks/:id - Delete a track
router.delete("/:id", async (req, res) => {
  try {
    const track = await Track.findByIdAndDelete(req.params.id);
    res.status(200).json(track);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
