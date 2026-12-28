const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const port = process.env.PORT || 3000;

app.get("/", (req, res) => {
  const htmlPath = path.join(__dirname, "index.html");

  fs.readFile(htmlPath, "utf8", (error, html) => {
    if (error) {
      console.error("Could not read index.html:", error);
      return res.status(500).send("Unable to load the page.");
    }

    res.type("html").send(html);
  });
});

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});