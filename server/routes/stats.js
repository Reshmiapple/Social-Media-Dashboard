// server/routes/stats.js
const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
  res.json([
    { _id: 1, name: "Followers", value: "12.4K" },
    { _id: 2, name: "Engagement", value: "3.2%" },
  ]);
});

module.exports = router;
