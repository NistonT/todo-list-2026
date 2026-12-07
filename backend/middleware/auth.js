const jwt = require("jsonwebtoken");
const SECRET_KEY = "FASTQWFGSADH";

function authMiddleware(req, res, next) {
	const authHeader = req.headers.authorization;

	console.log("🔍 [Middleware] Заголовок Authorization:", authHeader);

	if (!authHeader || !authHeader.startsWith("Bearer ")) {
		console.log(
			"❌ [Middleware] Ошибка: Нет заголовка или он не начинается с 'Bearer '",
		);
		return res
			.status(401)
			.json({ status: 401, message: "Токен не предоставлен" });
	}

	const token = authHeader.split(" ")[1];
	console.log("🔑 [Middleware] Извлеченный токен:", token);

	try {
		const decoded = jwt.verify(token, SECRET_KEY);
		console.log("✅ [Middleware] Токен валиден! Decoded:", decoded);
		req.user = decoded;
		next();
	} catch (error) {
		console.log("❌ [Middleware] Ошибка верификации JWT:", error.message);
		return res.status(401).json({ status: 401, message: "Невалидный токен" });
	}
}

module.exports = { authMiddleware };
