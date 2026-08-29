const { fetchRepositoryAnalytics } = require('../services/githubService');
const { processAnalyticsData } = require('../services/analyticsService');
const { calculateHealthScore } = require('../services/healthScoringService');
const { generateReport, convertToCsv } = require('../services/reportService');
const { memoryStore } = require('../config/database');

const createReport = async (req, res, next) => {
  try {
    const { owner, repo, type = 'weekly_digest' } = req.body;
    const token = req.headers.authorization ? req.headers.authorization.replace(/^Bearer\s+/i, '') : null;

    if (!owner || !repo) {
      return res.status(400).json({ success: false, message: 'Owner and repo are required' });
    }

    const rawData = await fetchRepositoryAnalytics(owner, repo, token);
    const analytics = processAnalyticsData(rawData);
    const health = calculateHealthScore({
      repository: rawData.repository,
      commits: rawData.commits,
      pullRequests: rawData.pullRequests,
      issues: rawData.issues,
    });

    const report = generateReport({
      type,
      repository: rawData.repository,
      analytics,
      health,
    });

    // Store in memory cache
    memoryStore.reports.set(report.id, report);

    return res.json({
      success: true,
      report,
    });
  } catch (error) {
    next(error);
  }
};

const getReports = async (req, res) => {
  const reports = Array.from(memoryStore.reports.values()).sort(
    (a, b) => new Date(b.generatedAt) - new Date(a.generatedAt)
  );
  return res.json({ success: true, reports });
};

const exportReportData = async (req, res, next) => {
  try {
    const { owner, repo, format = 'json', dataType = 'report', reportType = 'weekly_digest' } = req.query;
    const token = req.headers.authorization ? req.headers.authorization.replace(/^Bearer\s+/i, '') : null;

    const rawData = await fetchRepositoryAnalytics(owner || 'facebook', repo || 'react', token);
    const analytics = processAnalyticsData(rawData);
    const health = calculateHealthScore({
      repository: rawData.repository,
      commits: rawData.commits,
      pullRequests: rawData.pullRequests,
      issues: rawData.issues,
    });

    const report = generateReport({
      type: reportType,
      repository: rawData.repository,
      analytics,
      health,
    });

    if (format === 'markdown') {
      res.setHeader('Content-Type', 'text/markdown; charset=utf-8');
      res.setHeader('Content-Disposition', `attachment; filename="devpulse-${rawData.repository.name}-report.md"`);
      return res.send(report.markdown);
    }

    if (format === 'csv') {
      let csvContent = '';
      if (dataType === 'commits') {
        csvContent = convertToCsv(rawData.commits, 'commits');
      } else if (dataType === 'contributors') {
        csvContent = convertToCsv(analytics.contributors, 'contributors');
      } else if (dataType === 'pullRequests') {
        csvContent = convertToCsv(rawData.pullRequests, 'pullRequests');
      } else {
        csvContent = convertToCsv(rawData.commits, 'commits');
      }

      res.setHeader('Content-Type', 'text/csv; charset=utf-8');
      res.setHeader('Content-Disposition', `attachment; filename="devpulse-${rawData.repository.name}-${dataType}.csv"`);
      return res.send(csvContent);
    }

    // Default JSON
    return res.json({
      success: true,
      report,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createReport,
  getReports,
  exportReportData,
};
