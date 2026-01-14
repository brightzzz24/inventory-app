const jwt = require("jsonwebtoken");

const verifyToken = (req, res, next) => {
  const token = req.cookies.token;
  if (!token) return res.redirect("/login");

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // Menyimpan payload (username, role) [cite: 16]
    res.locals.user = decoded; // Agar bisa diakses di EJS
    next();
  } catch (err) {
    res.clearCookie("token");
    return res.redirect("/login");
  }
};

module.exports = verifyToken;
