const express = require('express');
const bodyParser = require('body-parser');
const db = require('./models'); // Import database
const apiRoutes = require('./routes/apiRoutes'); // Import routes

const app = express();
const PORT = 3000;

// Middleware Body Parser (agar bisa baca JSON)
app.use(bodyParser.json());

// Gunakan Routes dengan prefix /api
app.use('/api', apiRoutes);

// Sinkronisasi Database (Otomatis buat tabel jika belum ada)
db.sequelize.sync({ alter: true }).then(() => {
    console.log('>>> Database & Tabel Berhasil Sinkron! <<<');
    
    // Jalankan Server
    app.listen(PORT, () => {
        console.log(`Server berjalan di http://localhost:${PORT}`);
    });
}).catch(err => {
    console.error('Gagal koneksi database:', err);
});