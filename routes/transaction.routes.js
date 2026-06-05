const express = require('express');
const router = express.Router();
const transactionController = require('../controller/transaction.controller');
const upload = require('../middleware/upload');
const { verifyToken, isAdmin } = require('../middleware/auth');

router.post('/', verifyToken, upload.none(), transactionController.createTransaction);
router.get('/my', verifyToken, transactionController.getMyTransactions);
router.get('/all', verifyToken, isAdmin, transactionController.getAllTransactions);

module.exports = router;