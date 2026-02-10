const express = require('express');
const router = express.Router();
const controller = require('../controllers/ticketController');

router.post('/', controller.createTicket);
router.get('/', controller.getTickets);

module.exports = router;