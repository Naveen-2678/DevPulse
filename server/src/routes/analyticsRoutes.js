const express = require('express');
const router = express.Router();
const { getFullAnalytics, getHealthScoreOnly, getPunchcardOnly } = require('../controllers/analyticsController');

router.get('/:owner/:repo', getFullAnalytics);
router.get('/:owner/:repo/health', getHealthScoreOnly);
router.get('/:owner/:repo/punchcard', getPunchcardOnly);

module.exports = router;
