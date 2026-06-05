const express = require('express');
const router = express.Router();
const { exportExcel, exportPDF } = require('../controller/exportController');
const { verifyToken, isAdmin } = require('../middleware/auth');

router.get('/excel', verifyToken, isAdmin, exportExcel);
router.get('/pdf', verifyToken, isAdmin, exportPDF);

module.exports = router;