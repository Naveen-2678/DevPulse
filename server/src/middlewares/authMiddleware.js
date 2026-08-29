const extractAuthToken = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    req.githubToken = authHeader.substring(7).trim();
  }
  next();
};

module.exports = {
  extractAuthToken,
};
