const express = require('express');
const router = express.Router();

const { createActivity } = require('../controllers/activityController');

router.post('/activities', createActivity);

module.exports = router;
