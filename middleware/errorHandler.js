exports.notFound = (req, res) =>
  res.status(404).json({ error: `Route ${req.originalUrl} not found` });

exports.errorHandler = (err, req, res, next) => {
  if (err.name === "ValidationError") {
    return res.status(400).json({
      error: "Validation failed",
      details: Object.values(err.errors).map((e) => e.message),
    });
  }
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ error: "Invalid JSON payload" });
  }
  console.error(err.stack);
  res.status(500).json({ error: "Internal Server Error" });
};