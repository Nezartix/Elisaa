const express = require('express');
const router = express.Router();
const controller = require('../controllers/passengerController');

router.post('/', controller.addPassenger);
router.get('/', controller.getPassengers);

module.exports = router;