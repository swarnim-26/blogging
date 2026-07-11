const { pool } = require("../config/db");
const { ok, fail } = require("../utils/response");

function getLimitOffset(q) {
  const limit = Math.min(Number(q.limit || 12), 50);
  const page = Math.max(Number(q.page || 1), 1);
  const offset = (page - 1) * limit;
  return { limit, offset };
}

async function listPosts(req, res) {
  try {
    const { limit, offset } = getLimitOffset(req.query || {});

    const [rows] = await pool.query(
      `SELECT 
         p.id, p.title, p.body, p.topic, p.image,
         p.created_at, p.updated_at,
         u.id AS author_id, u.name AS author_name, u.avatar AS author_avatar,
         (SELECT COUNT(*) FROM comments c WHERE c.post_id = p.id) AS comments_count,
         (SELECT COUNT(*) FROM likes l WHERE l.post_id = p.id) AS likes_count
       FROM posts p
       JOIN users u ON u.id = p.author_id
       ORDER BY p.created_at DESC
       LIMIT ? OFFSET ?`,
      [limit, offset]
    );

    return ok(res, { posts: rows });
  } catch (err) {
    return fail(res, 500, "Failed to list posts", err.message);
  }
}

async function getPostById(req, res) {
  try {
    const { id } = req.params;

    const [rows] = await pool.query(
      `SELECT 
         p.id, p.title, p.body, p.topic, p.image,
         p.created_at, p.updated_at,
         u.id AS author_id, u.name AS author_name, u.avatar AS author_avatar,
         (SELECT COUNT(*) FROM comments c WHERE c.post_id = p.id) AS comments_count,
         (SELECT COUNT(*) FROM likes l WHERE l.post_id = p.id) AS likes_count
       FROM posts p
       JOIN users u ON u.id = p.author_id
       WHERE p.id = ? LIMIT 1`,
      [id]
    );

    if (!rows.length) return fail(res, 404, "Post not found");
    return ok(res, rows[0]);
  } catch (err) {
    return fail(res, 500, "Failed to load post", err.message);
  }
}

async function createPost(req, res) {
  try {
    const authorId = req.user?.id;
    const { title, body, topic } = req.body || {};
    if (!title || !body || !topic) return fail(res, 400, "title, body, topic are required");

    const imageFile = req.file;
    const imageUrl = imageFile ? `/uploads/${imageFile.filename}` : null;

    const [result] = await pool.query(
      "INSERT INTO posts (author_id, title, body, topic, image) VALUES (?, ?, ?, ?, ?)",
      [authorId, title, body, topic, imageUrl]
    );

    const newId = result.insertId;
    const [rows] = await pool.query("SELECT id, author_id, title, body, topic, image, created_at, updated_at FROM posts WHERE id = ?", [newId]);

    return ok(res, rows[0], "Post created");
  } catch (err) {
    return fail(res, 500, "Failed to create post", err.message);
  }
}

async function updatePost(req, res) {
  try {
    const userId = req.user?.id;
    const { id } = req.params;

    const { title, body, topic } = req.body || {};
    const imageFile = req.file;
    const imageUrl = imageFile ? `/uploads/${imageFile.filename}` : undefined;

    const [rows] = await pool.query("SELECT author_id FROM posts WHERE id = ? LIMIT 1", [id]);
    if (!rows.length) return fail(res, 404, "Post not found");
    if (rows[0].author_id !== userId) return fail(res, 403, "Not allowed");

    const update = [];
    const params = [];

    if (typeof title !== "undefined") {
      update.push("title = ?");
      params.push(title);
    }
    if (typeof body !== "undefined") {
      update.push("body = ?");
      params.push(body);
    }
    if (typeof topic !== "undefined") {
      update.push("topic = ?");
      params.push(topic);
    }
    if (typeof imageUrl !== "undefined") {
      update.push("image = ?");
      params.push(imageUrl);
    }

    if (!update.length) return fail(res, 400, "Nothing to update");

    params.push(id);
    await pool.query(`UPDATE posts SET ${update.join(", ")} , updated_at = NOW() WHERE id = ?`, params);

    const [updated] = await pool.query(
      "SELECT id, author_id, title, body, topic, image, created_at, updated_at FROM posts WHERE id = ?",
      [id]
    );

    return ok(res, updated[0], "Post updated");
  } catch (err) {
    return fail(res, 500, "Failed to update post", err.message);
  }
}

async function deletePost(req, res) {
  try {
    const userId = req.user?.id;
    const { id } = req.params;

    const [rows] = await pool.query("SELECT author_id FROM posts WHERE id = ? LIMIT 1", [id]);
    if (!rows.length) return fail(res, 404, "Post not found");
    if (rows[0].author_id !== userId) return fail(res, 403, "Not allowed");

    await pool.query("DELETE FROM posts WHERE id = ?", [id]);
    return ok(res, null, "Post deleted");
  } catch (err) {
    return fail(res, 500, "Failed to delete post", err.message);
  }
}

module.exports = { listPosts, getPostById, createPost, updatePost, deletePost };

