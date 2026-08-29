// High-fidelity Mock Analytics Service for popular & generated repositories
const { subDays, format, getDay, getHours } = require('date-fns');

const POPULAR_REPOS = [
  {
    owner: 'facebook',
    name: 'react',
    fullName: 'facebook/react',
    description: 'The library for web and native user interfaces',
    starsCount: 226400,
    forksCount: 45800,
    openIssues: 850,
    defaultBranch: 'main',
    language: 'JavaScript',
    topics: ['declarative', 'frontend', 'javascript', 'library', 'react', 'ui'],
    license: 'MIT',
    hasReadme: true,
    hasContributing: true,
    hasLicense: true,
    hasCi: true,
  },
  {
    owner: 'vercel',
    name: 'next.js',
    fullName: 'vercel/next.js',
    description: 'The React Framework for the Web',
    starsCount: 122100,
    forksCount: 26300,
    openIssues: 1420,
    defaultBranch: 'canary',
    language: 'TypeScript',
    topics: ['react', 'framework', 'nextjs', 'ssr', 'typescript'],
    license: 'MIT',
    hasReadme: true,
    hasContributing: true,
    hasLicense: true,
    hasCi: true,
  },
  {
    owner: 'tailwindlabs',
    name: 'tailwindcss',
    fullName: 'tailwindlabs/tailwindcss',
    description: 'A utility-first CSS framework for rapid UI development.',
    starsCount: 81400,
    forksCount: 4100,
    openIssues: 68,
    defaultBranch: 'master',
    language: 'TypeScript',
    topics: ['css', 'tailwind', 'utility-first', 'responsive-design'],
    license: 'MIT',
    hasReadme: true,
    hasContributing: true,
    hasLicense: true,
    hasCi: true,
  },
  {
    owner: 'torvalds',
    name: 'linux',
    fullName: 'torvalds/linux',
    description: 'Linux kernel source tree',
    starsCount: 178000,
    forksCount: 54000,
    openIssues: 320,
    defaultBranch: 'master',
    language: 'C',
    topics: ['c', 'kernel', 'linux', 'operating-system'],
    license: 'GPL-2.0',
    hasReadme: true,
    hasContributing: true,
    hasLicense: true,
    hasCi: true,
  }
];

const CONTRIBUTORS_POOL = [
  { login: 'acdlite', name: 'Andrew Clark', avatar_url: 'https://avatars.githubusercontent.com/u/3624098?v=4', role: 'Core Maintainer' },
  { login: 'sophiebits', name: 'Sophie Alpert', avatar_url: 'https://avatars.githubusercontent.com/u/6820?v=4', role: 'Maintainer' },
  { login: 'gaearon', name: 'Dan Abramov', avatar_url: 'https://avatars.githubusercontent.com/u/810438?v=4', role: 'Alum Maintainer' },
  { login: 'sebmarkbage', name: 'Sebastian Markbåge', avatar_url: 'https://avatars.githubusercontent.com/u/63648?v=4', role: 'Architect' },
  { login: 'rickhanlonii', name: 'Ricky Hanlon', avatar_url: 'https://avatars.githubusercontent.com/u/2440089?v=4', role: 'Core Developer' },
  { login: 'josephsavona', name: 'Joe Savona', avatar_url: 'https://avatars.githubusercontent.com/u/2677334?v=4', role: 'Research Engineer' },
  { login: 'timneutkens', name: 'Tim Neutkens', avatar_url: 'https://avatars.githubusercontent.com/u/6324199?v=4', role: 'Lead Architect' },
  { login: 'sokra', name: 'Tobias Koppers', avatar_url: 'https://avatars.githubusercontent.com/u/1365881?v=4', role: 'Turbopack Lead' },
  { login: 'adamwathan', name: 'Adam Wathan', avatar_url: 'https://avatars.githubusercontent.com/u/4323180?v=4', role: 'Creator' },
  { login: 'robinmalfait', name: 'Robin Malfait', avatar_url: 'https://avatars.githubusercontent.com/u/1834413?v=4', role: 'Staff Engineer' }
];

const generateMockCommits = (owner, repo, count = 60) => {
  const commits = [];
  const messages = [
    'feat(compiler): optimize AST traversal and cache memoization',
    'fix(core): resolve race condition in concurrent mode scheduler',
    'perf: reduce bundle size by pruning unused internal utilities',
    'docs: update developer API reference and migration notes',
    'refactor: modernize error boundary reporting telemetry',
    'test: add unit coverage for edge-case suspense hydration',
    'fix: ensure correct prop validation during server action execution',
    'chore: bump dev dependencies and update CI workflow matrix',
    'feat: introduce experimental incremental static revalidation hooks',
    'style: format codebase with strict lint rules'
  ];

  for (let i = 0; i < count; i++) {
    const daysAgo = Math.floor(i * 0.7);
    const date = subDays(new Date(), daysAgo);
    // Add time variation
    date.setHours(Math.floor(Math.random() * 16) + 8);
    date.setMinutes(Math.floor(Math.random() * 60));

    const author = CONTRIBUTORS_POOL[i % CONTRIBUTORS_POOL.length];
    const additions = Math.floor(Math.random() * 220) + 10;
    const deletions = Math.floor(Math.random() * 95) + 2;

    commits.push({
      sha: `${Math.random().toString(16).substring(2, 10)}${Math.random().toString(16).substring(2, 10)}`,
      message: messages[i % messages.length],
      author: {
        login: author.login,
        name: author.name,
        avatar_url: author.avatar_url,
      },
      date: date.toISOString(),
      stats: {
        additions,
        deletions,
        total: additions + deletions,
      },
      url: `https://github.com/${owner}/${repo}/commit/${i}`,
    });
  }

  return commits;
};

const generateMockPullRequests = (owner, repo, count = 35) => {
  const prs = [];
  const titles = [
    'Add React 19 forward-compatible hook definitions',
    'Fix layout shift when loading async chunks in edge runtime',
    'Improve streaming response throughput by 28%',
    'Refactor context provider to eliminate duplicate re-renders',
    'Enhance error messaging during unhandled suspense failures',
    'Add support for partial prerendering and fine-grained caches',
    'Upgrade bundler plugin to support latest ECMAScript target',
    'Implement type-safe route handlers for nested route patterns'
  ];

  const states = ['closed', 'closed', 'closed', 'open', 'open'];
  const mergedOptions = [true, true, true, false];

  for (let i = 0; i < count; i++) {
    const createdDaysAgo = Math.floor(i * 1.5) + 2;
    const createdAt = subDays(new Date(), createdDaysAgo);
    const state = states[i % states.length];
    const isMerged = state === 'closed' ? mergedOptions[i % mergedOptions.length] : false;
    const closedAt = state === 'closed' ? subDays(new Date(), createdDaysAgo - Math.floor(Math.random() * 3) - 1) : null;
    const author = CONTRIBUTORS_POOL[(i + 2) % CONTRIBUTORS_POOL.length];
    const additions = Math.floor(Math.random() * 450) + 25;
    const deletions = Math.floor(Math.random() * 210) + 5;

    // Time to merge in hours
    const turnaroundHours = closedAt ? Math.max(1, Math.round((new Date(closedAt) - new Date(createdAt)) / (1000 * 60 * 60))) : null;

    prs.push({
      id: 1000 + i,
      number: 4500 + i,
      title: titles[i % titles.length] + ` (#${4500 + i})`,
      state,
      merged: isMerged,
      createdAt: createdAt.toISOString(),
      closedAt: closedAt ? closedAt.toISOString() : null,
      mergedAt: isMerged && closedAt ? closedAt.toISOString() : null,
      turnaroundHours,
      user: {
        login: author.login,
        avatar_url: author.avatar_url,
      },
      additions,
      deletions,
      changedFiles: Math.floor(Math.random() * 12) + 1,
      sizeCategory: additions + deletions < 100 ? 'Small' : (additions + deletions < 500 ? 'Medium' : 'Large'),
      commentsCount: Math.floor(Math.random() * 14) + 1,
      reviewersCount: Math.floor(Math.random() * 3) + 1,
      labels: [i % 2 === 0 ? 'enhancement' : 'bug', i % 3 === 0 ? 'needs-review' : 'ready-to-merge'],
      url: `https://github.com/${owner}/${repo}/pull/${4500 + i}`,
    });
  }

  return prs;
};

const generateMockIssues = (owner, repo, count = 40) => {
  const issues = [];
  const issueTitles = [
    'Memory leak in long-lived concurrent transitions',
    'Hydration mismatch warning thrown on dynamic date formatting',
    'Unexpected error when combining nested suspense with error boundaries',
    'Documentation is missing guidance on server action cancellation',
    'Build fails when using strict ESM packaging in monorepo',
    'Feature Request: Provide custom telemetry hooks for route changes',
    'Typings error with ref callbacks in TypeScript 5.4+',
    'Performance regression in large table cell virtualization'
  ];

  for (let i = 0; i < count; i++) {
    const createdDaysAgo = Math.floor(i * 2) + 1;
    const createdAt = subDays(new Date(), createdDaysAgo);
    const isClosed = i % 3 !== 0;
    const closedAt = isClosed ? subDays(new Date(), Math.max(0, createdDaysAgo - Math.floor(Math.random() * 8) - 1)) : null;
    const author = CONTRIBUTORS_POOL[i % CONTRIBUTORS_POOL.length];
    
    // MTTR calculation
    const resolutionHours = isClosed && closedAt ? Math.max(2, Math.round((new Date(closedAt) - new Date(createdAt)) / (1000 * 60 * 60))) : null;
    const ageDays = Math.round((new Date() - new Date(createdAt)) / (1000 * 60 * 60 * 24));

    let ageCategory = '<7d';
    if (ageDays >= 90) ageCategory = '>90d';
    else if (ageDays >= 30) ageCategory = '30-90d';
    else if (ageDays >= 7) ageCategory = '7-30d';

    issues.push({
      id: 2000 + i,
      number: 1800 + i,
      title: issueTitles[i % issueTitles.length],
      state: isClosed ? 'closed' : 'open',
      createdAt: createdAt.toISOString(),
      closedAt: closedAt ? closedAt.toISOString() : null,
      resolutionHours,
      ageDays,
      ageCategory,
      user: {
        login: author.login,
        avatar_url: author.avatar_url,
      },
      commentsCount: Math.floor(Math.random() * 18) + 1,
      labels: [
        i % 2 === 0 ? 'type: bug' : 'type: feature',
        i % 4 === 0 ? 'priority: high' : 'priority: medium'
      ],
      url: `https://github.com/${owner}/${repo}/issues/${1800 + i}`,
    });
  }

  return issues;
};

const generatePunchcardData = () => {
  // 7 days (0: Sun to 6: Sat) x 24 hours
  const matrix = [];
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  for (let day = 0; day < 7; day++) {
    for (let hour = 0; hour < 24; hour++) {
      let base = 0;
      // Workday business hours peak (Mon-Fri 9am - 6pm)
      if (day >= 1 && day <= 5) {
        if (hour >= 9 && hour <= 18) {
          base = Math.floor(Math.random() * 18) + 8;
        } else if (hour >= 19 && hour <= 23) {
          base = Math.floor(Math.random() * 9) + 2;
        } else {
          base = Math.floor(Math.random() * 3);
        }
      } else {
        // Weekend activity
        if (hour >= 11 && hour <= 20) {
          base = Math.floor(Math.random() * 7) + 1;
        } else {
          base = Math.floor(Math.random() * 2);
        }
      }

      matrix.push({
        day: days[day],
        dayIndex: day,
        hour,
        commitCount: base,
      });
    }
  }

  return matrix;
};

const getMockRepoData = (owner = 'facebook', name = 'react') => {
  const matched = POPULAR_REPOS.find(
    (r) => r.owner.toLowerCase() === owner.toLowerCase() && r.name.toLowerCase() === name.toLowerCase()
  );

  const baseRepo = matched || {
    owner,
    name,
    fullName: `${owner}/${name}`,
    description: `Open-source software repository ${owner}/${name} analyzed with DevPulse`,
    starsCount: Math.floor(Math.random() * 35000) + 1200,
    forksCount: Math.floor(Math.random() * 6000) + 300,
    openIssues: Math.floor(Math.random() * 150) + 20,
    defaultBranch: 'main',
    language: 'TypeScript',
    topics: ['developer-tools', 'open-source', 'analytics'],
    license: 'MIT',
    hasReadme: true,
    hasContributing: true,
    hasLicense: true,
    hasCi: true,
  };

  const commits = generateMockCommits(owner, name, 80);
  const pullRequests = generateMockPullRequests(owner, name, 45);
  const issues = generateMockIssues(owner, name, 50);
  const punchcard = generatePunchcardData();

  return {
    repository: baseRepo,
    commits,
    pullRequests,
    issues,
    punchcard,
    contributorsPool: CONTRIBUTORS_POOL,
  };
};

module.exports = {
  POPULAR_REPOS,
  CONTRIBUTORS_POOL,
  getMockRepoData,
  generateMockCommits,
  generateMockPullRequests,
  generateMockIssues,
  generatePunchcardData,
};
