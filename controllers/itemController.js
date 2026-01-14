const Item = require("../models/item");
const { Op } = require("sequelize");

exports.getDashboard = async (req, res) => {
  try {
    // Hanya tampilkan yang is_active = 1 [cite: 24]
    const items = await Item.findAll({ where: { is_active: 1 } });
    res.render("dashboard", { items, user: req.user });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.createItem = async (req, res) => {
  try {
    const {
      item_name,
      category,
      price,
      stock_qty,
      min_stock,
      storage_location,
    } = req.body;

    // Audit Trail: created_by diambil dari token, bukan input user [cite: 20, 43]
    await Item.create({
      item_name,
      category,
      price,
      stock_qty,
      min_stock,
      storage_location,
      created_by: req.user.username,
      is_active: 1,
    });
    res.redirect("/dashboard");
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.updateItem = async (req, res) => {
  try {
    const { id, stock_qty, storage_location } = req.body; // Admin cuma update ini biasanya

    // Audit Trail: updated_by otomatis dari token [cite: 45]
    await Item.update(
      { ...req.body, updated_by: req.user.username },
      { where: { id } }
    );
    res.redirect("/dashboard");
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.softDeleteItem = async (req, res) => {
  try {
    // Soft Delete: Update is_active jadi 0, BUKAN DELETE SQL [cite: 22, 23, 46]
    await Item.update(
      { is_active: 0, updated_by: req.user.username },
      { where: { id: req.params.id } }
    );
    res.redirect("/dashboard");
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// ... kode createItem, updateItem, softDeleteItem sebelumnya ...

// [BARU] Fungsi untuk MENAMPILKAN form tambah
exports.formCreate = (req, res) => {
    // Render itemForm dengan data item = null (artinya mode tambah)
    res.render('itemForm', { item: null, user: req.user });
};

// [BARU] Fungsi untuk MENAMPILKAN form edit berdasarkan ID
exports.formEdit = async (req, res) => {
    try {
        const item = await Item.findOne({ where: { id: req.params.id } });
        // Render itemForm dengan data item yang ditemukan (artinya mode edit)
        res.render('itemForm', { item, user: req.user });
    } catch (error) {
        res.status(500).send(error.message);
    }
};