function ok(res, data, message) {
  return res.json({ success: true, message: message || undefined, data });
}

function fail(res, statusCode, message, details) {
  return res.status(statusCode).json({ success: false, message, details });
}

module.exports = { ok, fail };

