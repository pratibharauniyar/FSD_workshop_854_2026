const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const pages = path.join(__dirname, "pages");

app.get("/", (req, res) => {
  fs.readFile(path.join(pages, "home.html"), "utf8", (err, data) => {
    if (err) return res.status(500).send("Unable to load home page");
    res.type("html").send(data);
  });
});

app.get("/about", (req, res) => {
  fs.readFile(path.join(pages, "about.html"), "utf8", (err, data) => {
    if (err) return res.status(500).send("Unable to load about page");
    res.type("html").send(data);
  });
});

app.get("/contact", (req, res) => {
  fs.readFile(path.join(pages, "contact.html"), "utf8", (err, data) => {
    if (err) return res.status(500).send("Unable to load contact page");
    res.type("html").send(data);
  });
});

app.listen(3003, () => console.log("Express server running at http://localhost:3003"));
