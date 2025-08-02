
const sendErrorForDev = (err, res) => {
  const statusCode = err.statusCode || 500;
  const status = err.status || "error";
  return res.status(statusCode).json({
    status: status,
    error: err,
    message: err.message,
    stack: err.stack,
  });
};

const sendErrorForProd = (err, res) => {
  const statusCode = err.statusCode || 500;
  const status = err.status || "error";
  return res.status(statusCode).json({
    status: status,
    message: err.message,
  });
};

const globalError = (err, req, res, next) => {
  if (process.env.NODE_ENV === "development") {
    sendErrorForDev(err, res);
  } else if (process.env.NODE_ENV === "production") {
    sendErrorForProd(err, res);
  }
};

module.exports = globalError;
