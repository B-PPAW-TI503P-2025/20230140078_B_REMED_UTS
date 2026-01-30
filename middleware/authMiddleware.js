// Middleware untuk cek apakah user adalah Admin
const isAdmin = (req, res, next) => {
    const role = req.headers['x-user-role']; // Ambil role dari Header
    if (role === 'admin') {
        next(); // Lanjut ke controller
    } else {
        res.status(403).json({ message: 'Akses Ditolak: Hanya Admin yang boleh akses.' });
    }
};

// Middleware untuk cek apakah user adalah Member biasa
const isUser = (req, res, next) => {
    const role = req.headers['x-user-role'];
    if (role === 'user') {
        next();
    } else {
        res.status(403).json({ message: 'Akses Ditolak: Hanya User yang boleh meminjam.' });
    }
};

module.exports = { isAdmin, isUser };