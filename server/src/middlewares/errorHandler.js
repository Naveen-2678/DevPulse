const errorHandler = (err, req, res, next) => {
  console.error('Server Error:', err);

  const status = err.status || err.statusCode || 500;
  const message = err.message || 'Internal Server Error';

  return res.status(status).json({
    success: false,
    message,
    status,
    timestamp: new Date().toISOString(),
  });
};

module.exports = {
  errorHandler,
};
