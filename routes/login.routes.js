const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');
const loginController = require('../controller/login.controller');

router.post('/', upload.none(), loginController.loginAuth);
router.post('/register', upload.none(), loginController.registerAuth);

module.exports = router;