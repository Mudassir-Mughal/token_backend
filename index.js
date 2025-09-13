require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { GenerateToken04 } = require("./token04");

const app = express();
app.use(cors({ origin: true }));
app.use(express.json());

const APP_ID = Number(process.env.APP_ID);
const SERVER_SECRET = process.env.SERVER_SECRET;

app.get("/", (req, res) => {
  res.send("Zego Token Server is running ✅");
});

app.post("/getToken", (req, res) => {
  const { userID } = req.body;
  if (!userID || typeof userID !== "string") {
    return res.status(400).json({ error: "userID is required" });
  }

  const effectiveTimeInSeconds = 3600; // 1 hour
  try {
    const token = GenerateToken04(APP_ID, userID, SERVER_SECRET, effectiveTimeInSeconds, "");
    res.json({ token });
  } catch (err) {
    console.error("Token generation failed:", err);
    res.status(500).json({ error: "token_generation_failed" });
  }
});

app.listen(process.env.PORT || 8000, () => {
  console.log(`🚀 Zego Token Server running on http://localhost:${process.env.PORT || 8000}`);
});
