const { pool } = require("../config/db");
const { ok, fail } = require("../utils/response");

async function getCount(req, res) {
  try {
    const { postId } = req.params;
    const [rows] = await pool.query("SELECT COUNT(*) AS likes_count FROM likes WHERE post_id = ?", [postId]);
    return ok(res, { likes_count: rows[0].likes_count });
  } catch (err) {
    return fail(res, 500, "Failed to get likes count", err.message);
  }
}

async function toggle(req, res) {
  try {
    const userId = req.user?.id;
    const { postId } = req.params;

    const [existing] = await pool.query(
      "SELECT id FROM likes WHERE post_id = ? AND user_id = ? LIMIT 1",
      [postId, userId]
    );

    if (existing.length) {
      await pool.query("DELETE FROM likes WHERE post_id = ? AND user_id = ?", [postId, userId]);
      return ok(res, { liked: false }, "Like removed");
    }

    await pool.query("INSERT INTO likes (post_id, user_id) VALUES (?, ?)", [postId, userId]);
    return ok(res, { liked: true }, "Like added");
  } catch (err) {
    return fail(res, 500, "Failed to toggle like", err.message);
  }
}

async function remove(req, res) {
  try {
    const userId = req.user?.id;
    const { postId } = req.params;
    await pool.query("DELETE FROM likes WHERE post_id = ? AND user_id = ?", [postId, userId]);
    return ok(res, null, "Like removed");
  } catch (err) {
    return fail(res, 500, "Failed to remove like", err.message);
  }
}

module.exports = { getCount, toggle, remove };

