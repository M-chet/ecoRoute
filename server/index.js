import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { carbonFootprint } from "./ai.js";
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.post("/api/estimate", async (req, res) => {
  console.log("Incoming survey:", req.body);

  try {
    const result = await carbonFootprint(req.body);
    res.json(result);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});