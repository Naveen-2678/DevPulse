const express = require('express');
const router = express.Router();
const { getPopular, searchRepositories, getBookmarks, toggleBookmark } = require('../controllers/repoController');

router.get('/popular', getPopular);
router.get('/search', searchRepositories);
router.get('/bookmarks', getBookmarks);
router.post('/bookmarks/toggle', toggleBookmark);

module.exports = router;
