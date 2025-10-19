const { DataTypes } = require("sequelize");

const sequelize = require("../config/db");

const Product = sequelize.define(
  "product",
  {
    id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    quantity: {
      type: DataTypes.INTEGER,
      allowNull: false,
      default: 0,
    },
    price: {
      type: DataTypes.DOUBLE,
      allowNull: false,
      default: 0.0,
    },
    image: {
      type: DataTypes.STRING,
      allowNull: true,
    },
  },
  { timeStamps: true }
);

module.exports = Product;
