const express = require("express");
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
router.patch("/users/:id", update);
router.delete("/users/:id", remove);
router.get("/me", getMe);
router.get("/search", searchUsers);

module.exports = router;
