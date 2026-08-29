const { Octokit } = require('@octokit/rest');
const axios = require('axios');

const getOctokitInstance = (token) => {
  const authToken = token || process.env.GITHUB_TOKEN || '';
  const options = {
    userAgent: 'DevPulse-Analytics/1.0.0',
  };
  
  if (authToken && authToken.trim().length > 0) {
    options.auth = authToken.trim();
  }
  
  return new Octokit(options);
};

const getAxiosGitHubInstance = (token) => {
  const authToken = token || process.env.GITHUB_TOKEN || '';
  const headers = {
    'User-Agent': 'DevPulse-Analytics/1.0.0',
    'Accept': 'application/vnd.github.v3+json',
  };
  
  if (authToken && authToken.trim().length > 0) {
    headers['Authorization'] = `Bearer ${authToken.trim()}`;
  }
  
  return axios.create({
    baseURL: 'https://api.github.com',
    headers,
    timeout: 10000,
  });
};

module.exports = {
  getOctokitInstance,
  getAxiosGitHubInstance,
};
