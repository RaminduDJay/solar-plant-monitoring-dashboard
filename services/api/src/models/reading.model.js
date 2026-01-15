import mongoose from "mongoose";

const ReadingSchema = new mongoose.Schema({
  plant_id: Number,
  power_kw: Number,
  voltage: Number,
  current: Number,
  temp_c: Number,
  irradiance_wm2: Number,
  timestamp: { type: Date, default: Date.now }
});

export default mongoose.model("Reading", ReadingSchema);
