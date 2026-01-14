const express = require("express");
const cookieParser = require("cookie-parser");
const sequelize = require("./config/database");
const User = require("./models/user");
const Item = require("./models/item");
const routes = require("./routes/index");

const app = express();
require("dotenv").config();

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use("/", routes);

// Sync Database & Buat User Dummy [cite: 13, 14, 15]
sequelize.sync({ force: false }).then(async () => {
  console.log("Database Synced");
  // Cek jika user kosong, buat dummy
  const count = await User.count();
  if (count === 0) {
    await User.bulkCreate([
      { username: "manager1", password: "123", role: "manager" }, // [cite: 14]
      { username: "admin1", password: "123", role: "admin" }, // [cite: 15]
    ]);
    console.log("Dummy Users Created");
  }
  app.listen(3000, () => {
    console.log("---------------------------------------------");
    console.log("Server berhasil berjalan!");
    console.log("Silakan klik link ini untuk membuka aplikasi:");
    console.log("http://localhost:3000/login");
    console.log("---------------------------------------------");
  });
});
