const { verifyGitHubToken, getRateLimitStatus } = require('../services/githubService');

const verifyToken = async (req, res, next) => {
  try {
    const { token } = req.body;
    if (!token) {
      return res.status(400).json({ success: false, message: 'Personal Access Token is required' });
    }

    const result = await verifyGitHubToken(token);
    if (!result.valid) {
      return res.status(401).json({ success: false, message: result.message });
    }

    return res.json({
      success: true,
      user: result.user,
      rateLimit: result.rateLimit,
      message: 'GitHub authentication successful',
    });
  } catch (error) {
    next(error);
  }
};

const getRateLimits = async (req, res, next) => {
  try {
    const token = req.headers.authorization ? req.headers.authorization.replace(/^Bearer\s+/i, '') : null;
    const rateLimit = await getRateLimitStatus(token);
    return res.json({ success: true, rateLimit });
  } catch (error) {
    next(error);
  }
};

const getDemoUser = async (req, res) => {
  return res.json({
    success: true,
    user: {
      id: 'demo-devpulse-user',
      login: 'devpulse-demo',
      name: 'DevPulse Demo User',
      avatar_url: 'https://avatars.githubusercontent.com/u/9919?v=4',
      bio: 'Exploring developer productivity metrics with DevPulse Analytics',
      public_repos: 4,
      total_private_repos: 0,
      isDemo: true,
    },
  });
};

module.exports = {
  verifyToken,
  getRateLimits,
  getDemoUser,
};
