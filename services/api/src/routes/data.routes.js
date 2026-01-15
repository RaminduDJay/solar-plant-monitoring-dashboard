import express from "express";
import Reading from "../models/reading.model.js";

const router = express.Router();

router.post("/data", async (req, res) => {
  try {
    const reading = new Reading(req.body);
    await reading.save();
    res.status(201).json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/data/latest", async (req, res) => {
  const latest = await Reading.findOne().sort({ timestamp: -1 });
  res.json(latest);
});

export default router;
