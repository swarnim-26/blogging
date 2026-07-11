const { pool } = require("../config/db");
const { ok, fail } = require("../utils/response");

async function listByPost(req, res) {
  try {
    const { postId } = req.params;
    const [rows] = await pool.query(
      `SELECT 
         c.id, c.post_id, c.author_id,
         c.body,
         c.created_at, c.updated_at,
         u.name AS author_name, u.avatar AS author_avatar
       FROM comments c
       JOIN users u ON u.id = c.author_id
       WHERE c.post_id = ?
       ORDER BY c.created_at ASC`,
      [postId]
    );

    return ok(res, { comments: rows });
  } catch (err) {
    return fail(res, 500, "Failed to load comments", err.message);
  }
}

async function create(req, res) {
  try {
    const userId = req.user?.id;
    const { postId } = req.params;
    const { body } = req.body || {};
    if (!body) return fail(res, 400, "body is required");

    const [result] = await pool.query(
      "INSERT INTO comments (post_id, author_id, body) VALUES (?, ?, ?)",
      [postId, userId, body]
    );

    const newId = result.insertId;
    const [rows] = await pool.query(
      "SELECT id, post_id, author_id, body, created_at, updated_at FROM comments WHERE id = ?",
      [newId]
    );

    return ok(res, rows[0], "Comment added");
  } catch (err) {
    return fail(res, 500, "Failed to add comment", err.message);
  }
}

async function update(req, res) {
  try {
    const userId = req.user?.id;
    const { id } = req.params;
    const { body } = req.body || {};
    if (!body) return fail(res, 400, "body is required");

    const [rows] = await pool.query("SELECT author_id FROM comments WHERE id = ? LIMIT 1", [id]);
    if (!rows.length) return fail(res, 404, "Comment not found");
    if (rows[0].author_id !== userId) return fail(res, 403, "Not allowed");

    await pool.query("UPDATE comments SET body = ?, updated_at = NOW() WHERE id = ?", [body, id]);
    const [updated] = await pool.query("SELECT id, post_id, author_id, body, created_at, updated_at FROM comments WHERE id = ?", [id]);

    return ok(res, updated[0], "Comment updated");
  } catch (err) {
    return fail(res, 500, "Failed to update comment", err.message);
  }
}

async function remove(req, res) {
  try {
    const userId = req.user?.id;
    const { id } = req.params;

    const [rows] = await pool.query("SELECT author_id FROM comments WHERE id = ? LIMIT 1", [id]);
    if (!rows.length) return fail(res, 404, "Comment not found");
    if (rows[0].author_id !== userId) return fail(res, 403, "Not allowed");

    await pool.query("DELETE FROM comments WHERE id = ?", [id]);
    return ok(res, null, "Comment deleted");
  } catch (err) {
    return fail(res, 500, "Failed to delete comment", err.message);
  }
}

module.exports = { listByPost, create, update, remove };

