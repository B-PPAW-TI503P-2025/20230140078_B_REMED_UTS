const { Sequelize } = require('sequelize');

// Konfigurasi koneksi database
// 'library_geo_db' = nama database
// 'root' = username default XAMPP
// 'Dimaswh190805' = password default XAMPP (ganti sesuai password Anda)
const sequelize = new Sequelize('library_geo_db', 'root', 'Dimaswh190805', {
    host: 'localhost',
    dialect: 'mysql',
    logging: false // Supaya terminal bersih dari log SQL
});

module.exports = sequelize;