
const {Sequelize} = require("sequelize");
const dbConfig = require("../configs/database");
const config = dbConfig["development"];
const sequelize = new Sequelize(config.connection.database, config.connection.user, config.connection.password, {
  host: 'localhost',
  dialect: 'mysql'
});



module.exports = sequelize;