const express = require("express");
const { authMiddleware } = require("../middleware/auth");
const {
	register,
	login,
	update,
	remove,
	getMe,
	searchUsers,
} = require("./../controllers/authController");

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/search", searchUsers);

router.get("/me", authMiddleware, getMe);
router.patch("/users/:id", authMiddleware, update);
router.delete("/users/:id", authMiddleware, remove);

module.exports = router;
