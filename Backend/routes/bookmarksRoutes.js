const express = require("express");
const { requireAuth } = require("../middleware/authMiddleware");
const { listForMe, add, remove } = require("../controllers/bookmarksController");

const router = express.Router();

router.get("/me/bookmarks", requireAuth, listForMe);
router.post("/posts/:postId/bookmarks", requireAuth, add);
router.delete("/posts/:postId/bookmarks", requireAuth, remove);

module.exports = router;

