const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Application = sequelize.define('Application', {
  status: DataTypes.ENUM('pending', 'reviewed', 'accepted', 'rejected'),
});

module.exports = Application;
