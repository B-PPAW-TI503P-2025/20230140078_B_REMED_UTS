const express = require('express');
const router = express.Router();
const bookController = require('../controllers/bookController');
const borrowController = require('../controllers/borrowController');
const { isAdmin, isUser } = require('../middleware/authMiddleware');

// === PUBLIC ROUTES (Bisa diakses siapa saja) ===
router.get('/books', bookController.getAllBooks);
router.get('/books/:id', bookController.getBookById);

// === ADMIN ROUTES (Perlu header x-user-role: admin) ===
router.post('/books', isAdmin, bookController.createBook);
router.put('/books/:id', isAdmin, bookController.updateBook);
router.delete('/books/:id', isAdmin, bookController.deleteBook);

// === USER ROUTES (Perlu header x-user-role: user) ===
router.post('/borrow', isUser, borrowController.borrowBook);

module.exports = router;