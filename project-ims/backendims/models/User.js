const { DataTypes } = require("sequelize");
const sequelize = require("../config/database"); // Ensure this path is correct
const bcrypt = require("bcryptjs");

const User = sequelize.define("User", {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    name: { type: DataTypes.STRING, allowNull: false }, // ✅ Changed from 'username' to 'name'
    email: { type: DataTypes.STRING, allowNull: false, unique: true },
    role: { type: DataTypes.STRING, allowNull: false },
    password: { type: DataTypes.STRING, allowNull: false },
});

// Hash password before saving
User.beforeSave(async (user) => {
    if (user.changed("password")) {
        user.password = await bcrypt.hash(user.password, 10);
    }
});

module.exports = User;
