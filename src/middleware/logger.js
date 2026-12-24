function logger(req, res, next) {
  const start = Date.now();

  res.on('finish', () => {
    const time = new Date(start).toISOString();
    const shortId = req.id.slice(0, 8);
    const duration = Date.now() - start;
    console.log(`[${time}] ${shortId} ${req.method} ${req.originalUrl} ${res.statusCode} - ${duration}ms`);
  });

  next();
}

module.exports = logger;
