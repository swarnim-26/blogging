const express = require("express");
const multer = require("multer");
const path = require("path");
const { requireAuth } = require("../middleware/authMiddleware");
const { listPosts, getPostById, createPost, updatePost, deletePost } = require("../controllers/postController");

const router = express.Router();

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.join(process.cwd(), "uploads"));
  },
  filename: function (req, file, cb) {
    const ext = path.extname(file.originalname);
    const safeBase = path.basename(file.originalname, ext).replace(/[^a-zA-Z0-9_-]/g, "");
    cb(null, `${Date.now()}-${safeBase}${ext}`);
  },
});

const upload = multer({ storage });

router.get("/", listPosts);
router.get("/:id", getPostById);

router.post("/", requireAuth, upload.single("image"), createPost);
router.put("/:id", requireAuth, upload.single("image"), updatePost);
router.delete("/:id", requireAuth, deletePost);

module.exports = router;

