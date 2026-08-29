// Repository Health Scoring Engine for DevPulse

const calculateHealthScore = ({ repository, commits = [], pullRequests = [], issues = [] }) => {
  // 1. Activity & Freshness Score (0 - 25 points)
  let activityScore = 0;
  const recentCommits7Days = commits.filter(
    (c) => new Date(c.date) >= new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
  ).length;
  const recentCommits30Days = commits.filter(
    (c) => new Date(c.date) >= new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)
  ).length;

  if (recentCommits7Days >= 5) activityScore += 15;
  else if (recentCommits7Days >= 2) activityScore += 10;
  else if (recentCommits30Days >= 5) activityScore += 6;
  else if (recentCommits30Days >= 1) activityScore += 3;

  if (commits.length >= 30) activityScore += 10;
  else if (commits.length >= 10) activityScore += 6;
  else activityScore += 2;
  activityScore = Math.min(25, activityScore);

  // 2. PR Review Turnaround & Merge Efficiency (0 - 25 points)
  let prScore = 0;
  const mergedPRs = pullRequests.filter((pr) => pr.merged || (pr.state === 'closed' && pr.mergedAt));
  const openPRs = pullRequests.filter((pr) => pr.state === 'open');

  const validTurnarounds = pullRequests
    .filter((pr) => pr.turnaroundHours != null && pr.turnaroundHours > 0)
    .map((pr) => pr.turnaroundHours);

  const avgTurnaroundHours = validTurnarounds.length > 0
    ? validTurnarounds.reduce((sum, h) => sum + h, 0) / validTurnarounds.length
    : 48;

  // Turnaround latency scoring
  if (avgTurnaroundHours <= 24) prScore += 15;
  else if (avgTurnaroundHours <= 48) prScore += 12;
  else if (avgTurnaroundHours <= 96) prScore += 8;
  else prScore += 4;

  // Merge ratio scoring
  const totalPRs = pullRequests.length || 1;
  const mergeRatio = mergedPRs.length / totalPRs;
  if (mergeRatio >= 0.7) prScore += 10;
  else if (mergeRatio >= 0.4) prScore += 7;
  else prScore += 4;
  prScore = Math.min(25, prScore);

  // 3. Issue Resolution & MTTR Score (0 - 25 points)
  let issueScore = 0;
  const closedIssues = issues.filter((i) => i.state === 'closed');
  const validResolutions = issues
    .filter((i) => i.resolutionHours != null && i.resolutionHours > 0)
    .map((i) => i.resolutionHours);

  const avgMttrHours = validResolutions.length > 0
    ? validResolutions.reduce((sum, h) => sum + h, 0) / validResolutions.length
    : 72;

  if (avgMttrHours <= 48) issueScore += 13;
  else if (avgMttrHours <= 120) issueScore += 9;
  else if (avgMttrHours <= 240) issueScore += 6;
  else issueScore += 3;

  const totalIssues = issues.length || 1;
  const issueCloseRatio = closedIssues.length / totalIssues;
  if (issueCloseRatio >= 0.6) issueScore += 12;
  else if (issueCloseRatio >= 0.3) issueScore += 8;
  else issueScore += 4;
  issueScore = Math.min(25, issueScore);

  // 4. Community & Hygiene Score (0 - 25 points)
  let hygieneScore = 0;
  if (repository.hasReadme !== false) hygieneScore += 6;
  if (repository.hasLicense !== false || repository.license) hygieneScore += 6;
  if (repository.hasContributing !== false) hygieneScore += 6;
  if (repository.hasCi !== false) hygieneScore += 7;
  hygieneScore = Math.min(25, hygieneScore);

  // Total Score (0 - 100)
  const totalScore = Math.round(activityScore + prScore + issueScore + hygieneScore);

  // Determine Grade
  let grade = 'A+';
  let badgeColor = 'emerald';
  if (totalScore >= 90) {
    grade = 'A+';
    badgeColor = 'emerald';
  } else if (totalScore >= 80) {
    grade = 'A';
    badgeColor = 'teal';
  } else if (totalScore >= 70) {
    grade = 'B';
    badgeColor = 'blue';
  } else if (totalScore >= 60) {
    grade = 'C';
    badgeColor = 'amber';
  } else {
    grade = 'D';
    badgeColor = 'rose';
  }

  // Generate Actionable Health Recommendations
  const recommendations = [];

  if (avgTurnaroundHours > 48) {
    recommendations.push({
      category: 'Pull Requests',
      severity: 'medium',
      message: `Average PR review time is ${Math.round(avgTurnaroundHours / 24)} days. Set up automated reviewer assignment to speed up code reviews.`,
    });
  } else {
    recommendations.push({
      category: 'Pull Requests',
      severity: 'good',
      message: 'PR turnaround latency is within optimal range (<48h). Review pipeline is responsive.',
    });
  }

  if (avgMttrHours > 120) {
    recommendations.push({
      category: 'Issue Management',
      severity: 'high',
      message: `Mean Time to Resolution (MTTR) is ${Math.round(avgMttrHours / 24)} days. Consider implementing issue triage bots to categorize incoming bugs.`,
    });
  }

  if (recentCommits7Days < 2) {
    recommendations.push({
      category: 'Commit Cadence',
      severity: 'medium',
      message: 'Low commit activity in the past 7 days. Ensure active work branches are being merged consistently.',
    });
  } else {
    recommendations.push({
      category: 'Commit Cadence',
      severity: 'good',
      message: `Consistent commit frequency with ${recentCommits7Days} commits merged this week.`,
    });
  }

  if (!repository.hasContributing) {
    recommendations.push({
      category: 'Hygiene',
      severity: 'low',
      message: 'Missing CONTRIBUTING.md guide. Adding contribution guidelines encourages community participation.',
    });
  }

  return {
    totalScore,
    grade,
    badgeColor,
    breakdown: {
      activity: { score: activityScore, max: 25, percentage: Math.round((activityScore / 25) * 100) },
      pullRequests: { score: prScore, max: 25, percentage: Math.round((prScore / 25) * 100), avgTurnaroundHours: Math.round(avgTurnaroundHours) },
      issues: { score: issueScore, max: 25, percentage: Math.round((issueScore / 25) * 100), avgMttrHours: Math.round(avgMttrHours) },
      hygiene: { score: hygieneScore, max: 25, percentage: Math.round((hygieneScore / 25) * 100) },
    },
    recommendations,
  };
};

module.exports = {
  calculateHealthScore,
};
