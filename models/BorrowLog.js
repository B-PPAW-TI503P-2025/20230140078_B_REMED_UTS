const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const BorrowLog = sequelize.define('BorrowLog', {
    userId: {
        type: DataTypes.INTEGER, // Simulasi ID User
        allowNull: false
    },
    bookId: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    latitude: {
        type: DataTypes.FLOAT, // Lokasi Latitude
        allowNull: false
    },
    longitude: {
        type: DataTypes.FLOAT, // Lokasi Longitude
        allowNull: false
    }
});

module.exports = BorrowLog;