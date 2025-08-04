const { DataTypes } = require("sequelize");
const { sequelize } = require("../db/database");

const Address = sequelize.define(
  "Address",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      unique: true,
      references: {
        model: "Users", // Make sure your User model defines this table as "Users"
        key: "id",
      },
      onUpdate: "CASCADE",
      onDelete: "CASCADE",
    },
    address: {
      type: DataTypes.STRING, // Changed from FLOAT to STRING for addresses
      allowNull: false,
    },
  },
  {
    tableName: "addresses", // Fixed typo: plural "addresses"
    timestamps: true,
  }
);

// Define relationships
const User = require("./user");
User.hasMany(Address, { foreignKey: "userId" });
Address.belongsTo(User, { foreignKey: "userId" });

module.exports = Address;
