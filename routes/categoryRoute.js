const express = require("express");
const { createCategory } = require("../controllers/categoryController");
const router = express.Router();

router.get("/", (req, res) => {
  res.send("Hello World!");
});

router.post("/", createCategory);

module.exports = router;
