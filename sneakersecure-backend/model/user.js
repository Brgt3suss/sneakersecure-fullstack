const { DataTypes } = require("sequelize");
const { sequelize } = require("../db/database");

const User = sequelize.define(
  "User",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    username: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: {
        len: [3, 30], // Optional: restrict username length for better UX
      },
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: {
        isEmail: true,
      },
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
      // You will hash this before saving for security
    },
  },
  {
    tableName: "users", 
    timestamps: true,
  }
);

module.exports = User;
