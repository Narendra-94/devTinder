const express = require("express");

const app = express();

app.use("/test", (req, res) => {
  res.send("Hello from the server");
});

app.use("/namaste", (req, res) => {
  res.send("Namaste");
});

app.listen(3000, () => {
  console.log("Server is listening to this port on 3000");
});
