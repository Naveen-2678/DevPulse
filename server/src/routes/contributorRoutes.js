const express = require('express');
const router = express.Router();
const { getContributors, getContributorProfile } = require('../controllers/contributorController');

router.get('/:owner/:repo', getContributors);
router.get('/:owner/:repo/:username', getContributorProfile);

module.exports = router;
