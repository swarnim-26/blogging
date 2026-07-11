const { pool } = require("../config/db");
const { ok, fail } = require("../utils/response");

async function listForMe(req, res) {
  try {
    const userId = req.user?.id;

    const [rows] = await pool.query(
      `SELECT p.id, p.title, p.body, p.topic, p.image,
              u.name AS author_name, u.avatar AS author_avatar,
              (SELECT COUNT(*) FROM likes l WHERE l.post_id = p.id) AS likes_count,
              (SELECT COUNT(*) FROM comments c WHERE c.post_id = p.id) AS comments_count
       FROM bookmarks b
       JOIN posts p ON p.id = b.post_id
       JOIN users u ON u.id = p.author_id
       WHERE b.user_id = ?
       ORDER BY b.created_at DESC`,
      [userId]
    );

    return ok(res, { posts: rows });
  } catch (err) {
    return fail(res, 500, "Failed to load bookmarks", err.message);
  }
}

async function add(req, res) {
  try {
    const userId = req.user?.id;
    const { postId } = req.params;

    const [existing] = await pool.query("SELECT id FROM bookmarks WHERE post_id = ? AND user_id = ? LIMIT 1", [postId, userId]);
    if (existing.length) return ok(res, { bookmarked: true }, "Already bookmarked");

    await pool.query("INSERT INTO bookmarks (post_id, user_id) VALUES (?, ?)", [postId, userId]);
    return ok(res, { bookmarked: true }, "Bookmarked");
  } catch (err) {
    return fail(res, 500, "Failed to add bookmark", err.message);
  }
}

async function remove(req, res) {
  try {
    const userId = req.user?.id;
    const { postId } = req.params;
    await pool.query("DELETE FROM bookmarks WHERE post_id = ? AND user_id = ?", [postId, userId]);
    return ok(res, null, "Bookmark removed");
  } catch (err) {
    return fail(res, 500, "Failed to remove bookmark", err.message);
  }
}

module.exports = { listForMe, add, remove };

