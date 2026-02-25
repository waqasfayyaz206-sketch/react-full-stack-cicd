const express = require("express");
const app = express();

const PORT = 5000;

app.get("/api/health", (req, res) => {
  res.json({ status: "OK", service: "backend" });
});

app.get("/api/message", (req, res) => {
  res.json({ message: "Full-stack CI/CD app is working 🚀" });
});

app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});