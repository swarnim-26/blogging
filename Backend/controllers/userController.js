const { pool } = require("../config/db");
const { ok, fail } = require("../utils/response");

async function getMe(req, res) {
  try {
    const userId = req.user?.id;
    const [rows] = await pool.query(
      "SELECT id, email, name, avatar FROM users WHERE id = ? LIMIT 1",
      [userId]
    );
    if (!rows.length) return fail(res, 404, "User not found");
    return ok(res, rows[0]);
  } catch (err) {
    return fail(res, 500, "Failed to load user", err.message);
  }
}

async function updateMe(req, res) {
  try {
    const userId = req.user?.id;
    const { name } = req.body || {};

    // Optional avatar file upload support (multer field: avatar)
    const avatarFile = req.file;
    const avatarUrl = avatarFile ? `/uploads/${avatarFile.filename}` : undefined;

    const update = [];
    const params = [];

    if (typeof name !== "undefined") {
      update.push("name = ?");
      params.push(name);
    }

    if (typeof avatarUrl !== "undefined") {
      update.push("avatar = ?");
      params.push(avatarUrl);
    }

    if (!update.length) return fail(res, 400, "Nothing to update");

    params.push(userId);

    await pool.query(`UPDATE users SET ${update.join(", ")} WHERE id = ?`, params);

    const [rows] = await pool.query("SELECT id, email, name, avatar FROM users WHERE id = ? LIMIT 1", [userId]);

    return ok(res, rows[0], "Profile updated");
  } catch (err) {
    return fail(res, 500, "Failed to update profile", err.message);
  }
}

async function getUserById(req, res) {
  try {
    const { id } = req.params;
    const [rows] = await pool.query("SELECT id, email, name, avatar FROM users WHERE id = ? LIMIT 1", [id]);
    if (!rows.length) return fail(res, 404, "User not found");
    return ok(res, rows[0]);
  } catch (err) {
    return fail(res, 500, "Failed to load user", err.message);
  }
}

module.exports = { getMe, updateMe, getUserById };

