const express = require('express');
const router = express.Router();
const controller = require('../controllers/busController');

router.post('/', controller.addBus);
router.get('/', controller.getBuses);

module.exports = router;