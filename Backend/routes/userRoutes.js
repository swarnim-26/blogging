const express = require("express");
const multer = require("multer");
const path = require("path");
const { requireAuth } = require("../middleware/authMiddleware");
const { getMe, updateMe, getUserById } = require("../controllers/userController");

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

router.get("/me", requireAuth, getMe);
router.put("/me", requireAuth, upload.single("avatar"), updateMe);
router.get("/:id", getUserById);

module.exports = router;

