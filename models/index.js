const sequelize = require('../config/database');
const Book = require('./Book');
const BorrowLog = require('./BorrowLog');

const db = {
    sequelize,
    Book,
    BorrowLog
};

module.exports = db;