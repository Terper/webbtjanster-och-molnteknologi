import express from "express";
import dotenv from "dotenv";

dotenv.config();

const app = express();

const port = process.env.PORT || 3000;

const weekdays = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

app.get("/hello/:name", (req, res) => {
  res.send(`Hello ${req.params.name}!`);
});

app.get("/weekdays/:weekday", (req, res) => {
  const weekday = weekdays[parseInt(req.params.weekday)];
  if (!weekday) {
    res.status(400).send("Invalid weekday");
    return;
  }
  res.send(weekday);
});

app.listen(port, () => {
  console.log(`The server is running at http://localhost:${port}`);
});
