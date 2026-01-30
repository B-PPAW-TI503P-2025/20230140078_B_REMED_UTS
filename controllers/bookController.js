const { Book } = require('../models');

// Lihat semua buku
exports.getAllBooks = async (req, res) => {
    try {
        const books = await Book.findAll();
        res.json(books);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Lihat detail buku
exports.getBookById = async (req, res) => {
    try {
        const book = await Book.findByPk(req.params.id);
        if (!book) return res.status(404).json({ message: 'Buku tidak ditemukan' });
        res.json(book);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Tambah buku (Admin)
exports.createBook = async (req, res) => {
    try {
        const { title, author, stock } = req.body;
        if (!title || !author) {
            return res.status(400).json({ message: 'Title dan Author wajib diisi!' });
        }
        const newBook = await Book.create({ title, author, stock });
        res.status(201).json({ message: 'Buku berhasil dibuat', data: newBook });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Update buku (Admin)
exports.updateBook = async (req, res) => {
    try {
        const { id } = req.params;
        await Book.update(req.body, { where: { id } });
        res.json({ message: 'Buku berhasil diupdate' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Hapus buku (Admin)
exports.deleteBook = async (req, res) => {
    try {
        const { id } = req.params;
        await Book.destroy({ where: { id } });
        res.json({ message: 'Buku berhasil dihapus' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};