const { fetchRepositoryAnalytics } = require('../services/githubService');
const { processAnalyticsData } = require('../services/analyticsService');

const getContributors = async (req, res, next) => {
  try {
    const { owner, repo } = req.params;
    const token = req.headers.authorization ? req.headers.authorization.replace(/^Bearer\s+/i, '') : null;

    const rawData = await fetchRepositoryAnalytics(owner, repo, token);
    const analytics = processAnalyticsData(rawData);

    return res.json({
      success: true,
      repository: rawData.repository,
      totalContributors: analytics.contributors.length,
      contributors: analytics.contributors,
    });
  } catch (error) {
    next(error);
  }
};

const getContributorProfile = async (req, res, next) => {
  try {
    const { owner, repo, username } = req.params;
    const token = req.headers.authorization ? req.headers.authorization.replace(/^Bearer\s+/i, '') : null;

    const rawData = await fetchRepositoryAnalytics(owner, repo, token);
    const analytics = processAnalyticsData(rawData);

    const contributor = analytics.contributors.find(
      (c) => c.login.toLowerCase() === username.toLowerCase()
    );

    if (!contributor) {
      return res.status(404).json({ success: false, message: 'Contributor not found in repository analytics' });
    }

    const contributorCommits = rawData.commits.filter(
      (c) => (c.author?.login || '').toLowerCase() === username.toLowerCase()
    );

    const contributorPRs = rawData.pullRequests.filter(
      (p) => (p.user?.login || '').toLowerCase() === username.toLowerCase()
    );

    return res.json({
      success: true,
      repository: rawData.repository,
      contributor,
      commits: contributorCommits,
      pullRequests: contributorPRs,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getContributors,
  getContributorProfile,
};
