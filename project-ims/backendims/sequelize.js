const { Sequelize } = require("sequelize");
require("dotenv").config();

const sequelize = new Sequelize({
    dialect: "sqlite",
    storage: process.env.DB_NAME || "database.sqlite",
    logging: console.log, // Enable logging for debugging
});

(async () => {
    try {
        await sequelize.authenticate();
        console.log("✅ Database connected successfully");
    } catch (error) {
        console.error("❌ Database connection error:", error);
    }
})();

module.exports = { sequelize }; // ✅ Now it exports an object

