const { fetchRepositoryAnalytics } = require('../services/githubService');
const { processAnalyticsData } = require('../services/analyticsService');
const { calculateHealthScore } = require('../services/healthScoringService');

const getFullAnalytics = async (req, res, next) => {
  try {
    const { owner, repo } = req.params;
    const { refresh } = req.query;
    const token = req.headers.authorization ? req.headers.authorization.replace(/^Bearer\s+/i, '') : null;

    const rawData = await fetchRepositoryAnalytics(owner, repo, token, refresh === 'true');
    const analytics = processAnalyticsData(rawData);
    const health = calculateHealthScore({
      repository: rawData.repository,
      commits: rawData.commits,
      pullRequests: rawData.pullRequests,
      issues: rawData.issues,
    });

    return res.json({
      success: true,
      repository: rawData.repository,
      health,
      overview: analytics.overview,
      commits: analytics.commits,
      pullRequests: analytics.pullRequests,
      issues: analytics.issues,
      contributors: analytics.contributors,
      punchcard: analytics.punchcard,
      source: rawData.source,
      warning: rawData.warning,
      fetchedAt: new Date().toISOString(),
    });
  } catch (error) {
    next(error);
  }
};

const getHealthScoreOnly = async (req, res, next) => {
  try {
    const { owner, repo } = req.params;
    const token = req.headers.authorization ? req.headers.authorization.replace(/^Bearer\s+/i, '') : null;

    const rawData = await fetchRepositoryAnalytics(owner, repo, token);
    const health = calculateHealthScore({
      repository: rawData.repository,
      commits: rawData.commits,
      pullRequests: rawData.pullRequests,
      issues: rawData.issues,
    });

    return res.json({
      success: true,
      repository: rawData.repository,
      health,
    });
  } catch (error) {
    next(error);
  }
};

const getPunchcardOnly = async (req, res, next) => {
  try {
    const { owner, repo } = req.params;
    const token = req.headers.authorization ? req.headers.authorization.replace(/^Bearer\s+/i, '') : null;

    const rawData = await fetchRepositoryAnalytics(owner, repo, token);
    const analytics = processAnalyticsData(rawData);

    return res.json({
      success: true,
      repository: rawData.repository,
      punchcard: analytics.punchcard,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getFullAnalytics,
  getHealthScoreOnly,
  getPunchcardOnly,
};
