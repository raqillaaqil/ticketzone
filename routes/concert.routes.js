const express = require('express');
const router = express.Router();
const concertController = require('../controller/concert.controller');
const upload = require('../middleware/upload');
const { verifyToken, isAdmin } = require('../middleware/auth');

const uploadFields = upload.fields([
    { name: 'banner', maxCount: 1 },
    { name: 'venue_map', maxCount: 1 }
]);

// publik - tidak butuh token
router.get('/', concertController.getConcerts);
router.get('/:id', concertController.detailConcert);

// admin only
router.post('/', verifyToken, isAdmin, uploadFields, concertController.createConcert);
router.put('/:id', verifyToken, isAdmin, uploadFields, concertController.updateConcert);
router.delete('/:id', verifyToken, isAdmin, concertController.deleteConcert);

module.exports = router;