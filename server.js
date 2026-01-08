const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

app.post("/add-query", (req, res) => {
  const { query } = req.body;

  let response = "Sorry, I don't have an answer for that yet.";

  if (query.toLowerCase().includes("hours")) {
    response = "College working hours are from 9 AM to 4 PM.";
  } else if (query.toLowerCase().includes("library")) {
    response = "The library is open from 9 AM to 6 PM.";
  } else if (query.toLowerCase().includes("principal")) {
    response = "The principal office is located in the admin block.";
  }

  res.json({ response });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
