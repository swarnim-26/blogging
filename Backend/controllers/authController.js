const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { pool } = require("../config/db");
const { ok, fail } = require("../utils/response");

async function register(req, res) {
  try {
    const { email, password, name } = req.body || {};
    if (!email || !password) return fail(res, 400, "email and password are required");

    const [existing] = await pool.query("SELECT id FROM users WHERE email = ? LIMIT 1", [email]);
    if (existing.length) return fail(res, 409, "Email already registered");

    const hashed = await bcrypt.hash(password, 10);
    const [result] = await pool.query(
      "INSERT INTO users (email, password_hash, name, avatar) VALUES (?, ?, ?, ?) ",
      [email, hashed, name || null, null]
    );

    const userId = result.insertId;
    const token = jwt.sign({ id: userId, email, role: "user" }, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES_IN || "7d",
    });

    return ok(res, { token, user: { id: userId, email, name: name || null, avatar: null } }, "Registered");
  } catch (err) {
    return fail(res, 500, "Registration failed", err.message);
  }
}

async function login(req, res) {
  try {
    const { email, password } = req.body || {};
    if (!email || !password) return fail(res, 400, "email and password are required");

    const [rows] = await pool.query(
      "SELECT id, email, password_hash, name, avatar FROM users WHERE email = ? LIMIT 1",
      [email]
    );
    if (!rows.length) return fail(res, 401, "Invalid credentials");

    const user = rows[0];
    const match = await bcrypt.compare(password, user.password_hash);
    if (!match) return fail(res, 401, "Invalid credentials");

    const token = jwt.sign({ id: user.id, email: user.email, role: "user" }, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES_IN || "7d",
    });

    return ok(
      res,
      { token, user: { id: user.id, email: user.email, name: user.name, avatar: user.avatar } },
      "Logged in"
    );
  } catch (err) {
    return fail(res, 500, "Login failed", err.message);
  }
}

module.exports = { register, login };

