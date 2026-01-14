const User = require("../models/user");
const jwt = require("jsonwebtoken");

exports.login = async (req, res) => {
  const { username, password } = req.body;
  const user = await User.findOne({ where: { username, password } });

  if (!user) return res.send("Username/Password salah");

  // Payload token memuat username dan role [cite: 16]
  const token = jwt.sign(
    { id: user.id, username: user.username, role: user.role },
    process.env.JWT_SECRET
  );

  res.cookie("token", token, { httpOnly: true });
  res.redirect("/dashboard");
};

exports.logout = (req, res) => {
  res.clearCookie("token");
  res.redirect("/login");
};
