const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Item = sequelize.define(
  "Item",
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    item_name: { type: DataTypes.STRING, allowNull: false },
    category: { type: DataTypes.STRING },
    price: { type: DataTypes.INTEGER },
    stock_qty: { type: DataTypes.INTEGER },
    min_stock: { type: DataTypes.INTEGER }, // Batas minimum untuk peringatan [cite: 9]
    storage_location: { type: DataTypes.STRING },
    is_active: { type: DataTypes.BOOLEAN, defaultValue: 1 }, // Soft Delete Flag [cite: 10]
    created_by: { type: DataTypes.STRING }, // Audit Trail [cite: 10, 19]
    updated_by: { type: DataTypes.STRING }, // Audit Trail
  },
  {
    timestamps: true, // Mengaktifkan created_at dan updated_at [cite: 39]
    createdAt: "created_at",
    updatedAt: "updated_at",
  }
);

module.exports = Item;
