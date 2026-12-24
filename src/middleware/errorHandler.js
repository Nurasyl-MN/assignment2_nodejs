// Express recognizes error middleware by its four arguments.
function errorHandler(err, req, res, next) {
  if (res.headersSent) {
    return next(err);
  }

  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({
      error: { status: 400, message: 'Invalid JSON in request body' }
    });
  }

  console.error(`[${req.id}]`, err.stack || err.message);
  res.status(500).json({
    error: {
      status: 500,
      message: 'Internal server error',
      requestId: req.id
    }
  });
}

module.exports = errorHandler;
