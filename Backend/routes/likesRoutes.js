const express = require("express");
const { requireAuth } = require("../middleware/authMiddleware");
const { getCount, toggle, remove } = require("../controllers/likesController");

const router = express.Router();

router.get("/posts/:postId/likes", getCount);
router.post("/posts/:postId/likes", requireAuth, toggle);
router.delete("/posts/:postId/likes", requireAuth, remove);

module.exports = router;

