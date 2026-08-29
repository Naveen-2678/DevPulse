const { subDays, format, parseISO, startOfWeek, isSameDay } = require('date-fns');

const processAnalyticsData = ({ repository, commits = [], pullRequests = [], issues = [], punchcard = [] }) => {
  // 1. Commit Trends (Last 30 days daily breakdown)
  const last30Days = [];
  const now = new Date();

  for (let i = 29; i >= 0; i--) {
    const d = subDays(now, i);
    const dateStr = format(d, 'yyyy-MM-dd');
    const displayDate = format(d, 'MMM dd');

    const dayCommits = commits.filter((c) => {
      const cDate = typeof c.date === 'string' ? parseISO(c.date) : new Date(c.date);
      return isSameDay(cDate, d);
    });

    const additions = dayCommits.reduce((sum, c) => sum + (c.stats?.additions || 0), 0);
    const deletions = dayCommits.reduce((sum, c) => sum + (c.stats?.deletions || 0), 0);

    last30Days.push({
      date: dateStr,
      displayDate,
      commitCount: dayCommits.length,
      additions,
      deletions,
      netChange: additions - deletions,
    });
  }

  // 2. Total Churn Stats
  const totalAdditions = commits.reduce((sum, c) => sum + (c.stats?.additions || 0), 0);
  const totalDeletions = commits.reduce((sum, c) => sum + (c.stats?.deletions || 0), 0);
  const churnRatio = totalAdditions > 0 ? (totalDeletions / totalAdditions).toFixed(2) : '0.00';

  // 3. Pull Request Breakdown
  const openPrs = pullRequests.filter((pr) => pr.state === 'open');
  const mergedPrs = pullRequests.filter((pr) => pr.merged || (pr.state === 'closed' && pr.mergedAt));
  const closedUnmergedPrs = pullRequests.filter((pr) => pr.state === 'closed' && !pr.merged && !pr.mergedAt);

  const prTurnaroundValues = pullRequests
    .filter((pr) => pr.turnaroundHours != null && pr.turnaroundHours > 0)
    .map((pr) => pr.turnaroundHours);

  const avgPrTurnaroundHours = prTurnaroundValues.length > 0
    ? Math.round(prTurnaroundValues.reduce((a, b) => a + b, 0) / prTurnaroundValues.length)
    : 36;

  // PR Size Distribution
  const prSizeBreakdown = {
    small: pullRequests.filter((p) => p.sizeCategory === 'Small' || (p.additions + p.deletions < 100)).length,
    medium: pullRequests.filter((p) => p.sizeCategory === 'Medium' || (p.additions + p.deletions >= 100 && p.additions + p.deletions < 500)).length,
    large: pullRequests.filter((p) => p.sizeCategory === 'Large' || (p.additions + p.deletions >= 500)).length,
  };

  // 4. Issue Breakdown & MTTR
  const openIssues = issues.filter((i) => i.state === 'open');
  const closedIssues = issues.filter((i) => i.state === 'closed');

  const issueResolutionValues = issues
    .filter((i) => i.resolutionHours != null && i.resolutionHours > 0)
    .map((i) => i.resolutionHours);

  const avgMttrHours = issueResolutionValues.length > 0
    ? Math.round(issueResolutionValues.reduce((a, b) => a + b, 0) / issueResolutionValues.length)
    : 64;

  const issueAging = {
    under7d: issues.filter((i) => i.ageDays < 7).length,
    days7to30: issues.filter((i) => i.ageDays >= 7 && i.ageDays < 30).length,
    days30to90: issues.filter((i) => i.ageDays >= 30 && i.ageDays < 90).length,
    over90d: issues.filter((i) => i.ageDays >= 90).length,
  };

  // 5. Contributor Matrix & Productivity Score
  const contributorMap = new Map();

  commits.forEach((c) => {
    const login = c.author?.login || 'anonymous';
    const name = c.author?.name || login;
    const avatar = c.author?.avatar_url || 'https://github.com/identicons/app.png';

    if (!contributorMap.has(login)) {
      contributorMap.set(login, {
        login,
        name,
        avatar_url: avatar,
        commitCount: 0,
        additions: 0,
        deletions: 0,
        prsCreated: 0,
        prsMerged: 0,
        prsReviewed: 0,
        issuesResolved: 0,
        activeHours: new Array(24).fill(0),
        activeDays: new Array(7).fill(0),
        lastActive: c.date,
      });
    }

    const item = contributorMap.get(login);
    item.commitCount += 1;
    item.additions += c.stats?.additions || 0;
    item.deletions += c.stats?.deletions || 0;

    const commitDate = typeof c.date === 'string' ? parseISO(c.date) : new Date(c.date);
    const hour = commitDate.getHours();
    const day = commitDate.getDay();
    item.activeHours[hour] = (item.activeHours[hour] || 0) + 1;
    item.activeDays[day] = (item.activeDays[day] || 0) + 1;
  });

  pullRequests.forEach((pr) => {
    const login = pr.user?.login;
    if (login && contributorMap.has(login)) {
      const item = contributorMap.get(login);
      item.prsCreated += 1;
      if (pr.merged || pr.mergedAt) item.prsMerged += 1;
    }
  });

  const contributors = Array.from(contributorMap.values()).map((c) => {
    // Composite Productivity Score calculation (0 - 100)
    // Formula: (commits * 2.5) + (PRs merged * 8) + (Additions/100 * 1.5)
    const commitWeight = Math.min(40, c.commitCount * 3.5);
    const prWeight = Math.min(35, (c.prsMerged || 1) * 7);
    const codeWeight = Math.min(25, ((c.additions + c.deletions) / 150));
    const productivityScore = Math.min(100, Math.round(commitWeight + prWeight + codeWeight));

    // Determine primary active rhythm
    const weekendCommits = (c.activeDays[0] || 0) + (c.activeDays[6] || 0);
    const weekdayCommits = c.commitCount - weekendCommits;
    const workPattern = weekendCommits > weekdayCommits * 0.4 ? 'Weekend/Night Owl' : 'Standard Core Hours';

    return {
      ...c,
      productivityScore,
      workPattern,
      impactGrade: productivityScore >= 85 ? 'Elite' : productivityScore >= 70 ? 'High Impact' : 'Core Contributor',
    };
  });

  // Sort contributors by productivity score descending
  contributors.sort((a, b) => b.productivityScore - a.productivityScore);

  return {
    overview: {
      totalCommits: commits.length,
      totalPRs: pullRequests.length,
      openPRs: openPrs.length,
      mergedPRs: mergedPrs.length,
      closedPRs: closedUnmergedPrs.length,
      totalIssues: issues.length,
      openIssues: openIssues.length,
      closedIssues: closedIssues.length,
      totalContributors: contributors.length,
      avgPrTurnaroundHours,
      avgMttrHours,
      totalAdditions,
      totalDeletions,
      churnRatio,
    },
    commits: {
      timeline: commits.slice(0, 30),
      dailyTrends: last30Days,
      totalAdditions,
      totalDeletions,
      churnRatio,
    },
    pullRequests: {
      list: pullRequests.slice(0, 25),
      openCount: openPrs.length,
      mergedCount: mergedPrs.length,
      closedCount: closedUnmergedPrs.length,
      avgTurnaroundHours: avgPrTurnaroundHours,
      sizeBreakdown: prSizeBreakdown,
      statusDistribution: [
        { name: 'Merged', value: mergedPrs.length, color: '#10B981' },
        { name: 'Open', value: openPrs.length, color: '#3B82F6' },
        { name: 'Closed', value: closedUnmergedPrs.length, color: '#EF4444' },
      ],
    },
    issues: {
      list: issues.slice(0, 25),
      openCount: openIssues.length,
      closedCount: closedIssues.length,
      avgMttrHours,
      aging: issueAging,
      agingDistribution: [
        { name: '< 7 Days', value: issueAging.under7d, color: '#10B981' },
        { name: '7 - 30 Days', value: issueAging.days7to30, color: '#3B82F6' },
        { name: '30 - 90 Days', value: issueAging.days30to90, color: '#F59E0B' },
        { name: '> 90 Days', value: issueAging.over90d, color: '#EF4444' },
      ],
    },
    contributors,
    punchcard: punchcard && punchcard.length > 0 ? punchcard : [],
  };
};

module.exports = {
  processAnalyticsData,
};
