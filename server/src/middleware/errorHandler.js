export function createError(statusCode, message) {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
}

export function errorHandler(error, req, res, next) {
  if (res.headersSent) {
    return next(error);
  }
  if (error.code === 11000) {
    return res.status(409).json({ message: "This phone number is already registered." });
  }
  if (error.name === "ValidationError") {
    const messages = [];
    for (const field of Object.values(error.errors)) {
      messages.push(field.message);
    }
    return res.status(400).json({ message: messages.join(" ") });
  }
  if (error.type === "entity.parse.failed") {
    return res.status(400).json({ message: "Request body must be valid JSON." });
  }
  if (error.statusCode) {
    return res.status(error.statusCode).json({ message: error.message });
  }
  console.error("Request failed:", error.message);
  return res.status(500).json({ message: "Something went wrong. Please try again." });
}
