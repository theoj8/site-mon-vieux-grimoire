const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.json({ message: "Nouvelle route" });
});

module.exports = app;
