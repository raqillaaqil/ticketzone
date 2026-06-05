const express = require('express');
const router = express.Router();
const ticketController = require('../controller/ticket.controller');
const upload = require('../middleware/upload');
const { verifyToken, isAdmin } = require('../middleware/auth');

router.post('/', verifyToken, isAdmin, upload.none(), ticketController.createTicket);
router.put('/:id', verifyToken, isAdmin, upload.none(), ticketController.updateTicket);
router.delete('/:id', verifyToken, isAdmin, upload.none(), ticketController.deleteTicket);

module.exports = router;