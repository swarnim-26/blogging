const express = require("express");
const { requireAuth } = require("../middleware/authMiddleware");
const { listByPost, create, update, remove } = require("../controllers/commentsController");

const router = express.Router();

router.get("/posts/:postId/comments", listByPost);
router.post("/posts/:postId/comments", requireAuth, create);

router.put("/comments/:id", requireAuth, update);
router.delete("/comments/:id", requireAuth, remove);

module.exports = router;

