require("dotenv").config({ path: "config.env" });
const express = require("express");
const morgan = require("morgan");

const dbConnection = require("./config/database");

// Connect to DB
dbConnection();

// express app
const app = express();

// middlewares
app.use(express.json());
if (process.env.NODE_ENV === "development") {
  app.use(morgan("dev"));
  console.log(`mode: ${process.env.NODE_ENV}`);
}

// routes
app.use("/api/v1/categories", require("./routes/categoryRoute"));

const PORT = process.env.PORT || 8000;
app.listen(PORT, () => {
  console.log(`Server started on http://localhost:${PORT}`);
});
