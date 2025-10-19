const { Sequelize } = require("sequelize");

require("dotenv").config();

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PWD,
  {
    dialect: "postgres",
    host: process.env.DB_HOST,
  }
);

async function handleAuthenticate(params) {
  try {
    await sequelize.authenticate();
    console.log("Authentication successfully.");
  } catch (error) {
    console.error("Failed to authenticate database.", error.message);
  }
}

handleAuthenticate();

module.exports = sequelize;
