const { Book, BorrowLog } = require('../models');

exports.borrowBook = async (req, res) => {
    try {
        const userId = req.headers['x-user-id']; // Ambil ID User dari Header
        const { bookId, latitude, longitude } = req.body;

        // Validasi input
        if (!userId) return res.status(400).json({ message: 'Header x-user-id wajib ada' });
        if (!bookId || !latitude || !longitude) return res.status(400).json({ message: 'Data tidak lengkap' });

        // Cek Stok Buku
        const book = await Book.findByPk(bookId);
        if (!book) return res.status(404).json({ message: 'Buku tidak ditemukan' });
        if (book.stock < 1) return res.status(400).json({ message: 'Stok buku habis!' });

        // Kurangi Stok & Catat Log
        book.stock -= 1;
        await book.save();

        const log = await BorrowLog.create({
            userId,
            bookId,
            latitude,
            longitude
        });

        res.status(200).json({ message: 'Peminjaman Berhasil', data: log });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};