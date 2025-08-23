const path = require("path");

require("dotenv").config({ path: "config.env" });
const express = require("express");
const morgan = require("morgan");
const qs = require("qs"); 

const dbConnection = require("./config/database");
const ApiError = require("./utils/apiError");
const globalError = require("./middlewares/errorMiddleware");

// express app
const app = express();   

// Advanced query string parser for cleaner URL query handling
app.set('query parser', str => qs.parse(str));

// Connect to DB
dbConnection();


// middlewares
app.use(express.json());
app.use(express.static(path.join(__dirname, "uploads")));

if (process.env.NODE_ENV === "development") {
  app.use(morgan("dev"));
  console.log(`mode: ${process.env.NODE_ENV}`);
}

// routes
app.use("/api/v1/categories", require("./routes/categoryRoute"));
app.use("/api/v1/subcategories", require("./routes/subCategoryRoute"));
app.use("/api/v1/brands", require("./routes/brandRoute"));
app.use("/api/v1/products", require("./routes/productRoute"));

// Global routes not found
app.use((req, res, next) => {
  // const error = new Error(`Route ${req.originalUrl} not found`);
  // error.statusCode = 404;
  // next(error);
  next(new ApiError(`Route ${req.originalUrl} not found`, 404));
});

// Global error handler middleware from express
app.use(globalError);

const PORT = process.env.PORT || 8000;
const server = app.listen(PORT, () => {
  console.log(`Server started on http://localhost:${PORT}`);
});

// Global error (rejection) handler outside express
process.on("unhandledRejection", (err) => {
  console.error(`UnhandledRejection Errors: ${err.name} | ${err.message}`);
  server.close(() => {
    console.error("Shutting down...");
    process.exit(1);
  });
});
