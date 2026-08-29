const express = require('express');
const router = express.Router();
const { createReport, getReports, exportReportData } = require('../controllers/reportController');

router.post('/generate', createReport);
router.get('/', getReports);
router.get('/export', exportReportData);

module.exports = router;
