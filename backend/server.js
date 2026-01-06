const express = require("express");
const app = express();

// basic route
app.get("/", (req, res) => {
  res.send("Smart Business Dashboard API is running");
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
