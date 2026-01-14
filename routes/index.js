const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");
const itemController = require("../controllers/itemController");
const verifyToken = require("../middleware/authMiddleware");

// Auth Routes
router.get("/login", (req, res) => res.render("login"));
router.post("/login", authController.login);
router.get("/logout", authController.logout);

// Dashboard Routes (Semua harus login) [cite: 17]
router.use(verifyToken);
router.get("/dashboard", itemController.getDashboard);

// Route Create & Delete (Hanya Manager) [cite: 29, 31]
router.post(
  "/items/create",
  (req, res, next) => {
    if (req.user.role !== "manager")
      return res.status(403).send("Akses Ditolak");
    next();
  },
  itemController.createItem
);

router.get(
  "/delete/:id",
  (req, res, next) => {
    if (req.user.role !== "manager")
      return res.status(403).send("Akses Ditolak");
    next();
  },
  itemController.softDeleteItem
);

// Route Edit (Manager & Admin boleh akses) [cite: 30]
router.post("/items/update", itemController.updateItem);

module.exports = router;

// Route Dashboard
router.get('/dashboard', verifyToken, itemController.getDashboard);

// [BARU] Route TAMPILKAN Form Tambah (Hanya Manager)
router.get('/items/add', verifyToken, (req, res, next) => {
    if(req.user.role !== 'manager') return res.status(403).send('Akses Ditolak');
    next();
}, itemController.formCreate);

// [BARU] Route TAMPILKAN Form Edit (Manager & Admin Boleh)
router.get('/edit/:id', verifyToken, itemController.formEdit);

// ... sisa route post create/update/delete ...