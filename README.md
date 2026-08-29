# DevPulse - Developer Productivity & Repository Analytics Platform

[![License: MIT](https://img.shields.io/badge/License-MIT-indigo.svg)](https://opensource.org/licenses/MIT)
[![Node.js](https://img.shields.io/badge/Node.js-v20%2B-green.svg)](https://nodejs.org)
[![React](https://img.shields.io/badge/React-18.3-blue.svg)](https://reactjs.org)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Prisma-336791.svg)](https://www.postgresql.org)
[![GitHub API](https://img.shields.io/badge/GitHub-REST%20API-181717.svg)](https://docs.github.com/en/rest)

**DevPulse** is a full-stack developer analytics platform designed to analyze repository activity, commit rhythms, pull request lifecycles, and issue resolution metrics. Built with **React**, **Node.js**, **Express.js**, **PostgreSQL / Prisma ORM**, and the **GitHub REST API**, DevPulse empowers engineering teams with interactive dashboards, developer productivity scoring, repository health audits, and automated activity digests.

---

## Key Features

- **Interactive Analytics Dashboards**:
  - **Overview**: Real-time repository KPIs, composite health grade, commit velocity, and recent activity feed.
  - **Commits & Code Churn**: Daily line additions vs deletions, net code growth, and 7x24 commit punchcard matrix heatmap.
  - **Pull Request Lifecycle**: Merged, open, and closed PR distributions, PR turnaround time (latency to first review and merge), and PR size correlation charts.
  - **Issues & MTTR**: Resolution burnup rate, Mean Time to Resolution (MTTR), issue aging distribution (`<7d`, `7-30d`, `30-90d`, `>90d`), and priority labels.
  - **Developer Productivity Matrix**: Composite Developer Productivity Score (0-100), contributor leaderboard, work rhythms (core hours vs night owl), and radar competency breakdown.
  - **Repository Health Audit**: Algorithmic 0-100 health evaluation across Commit Cadence, PR Review Speed, Issue MTTR, and Repository Hygiene with actionable improvement checklists.
  - **Automated Activity Reporting**: Automated generation of Weekly Engineering Digests, Executive Summaries, and instant exports to **Markdown**, **CSV**, and **JSON**.

- **Authentication & Flexible Runtime Modes**:
  - **Personal Access Token (PAT)**: Live rate-limit tracker (requests remaining, reset countdown) and public/private repo inspection.
  - **Zero-Config Demo Mode**: Pre-loaded with high-fidelity telemetry for popular repositories (`facebook/react`, `vercel/next.js`, `tailwindlabs/tailwindcss`, `torvalds/linux`).
  - **PostgreSQL / SQLite Dual Support**: Works out-of-the-box locally with SQLite and effortlessly switches to PostgreSQL in production.

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 18, Vite, Tailwind CSS, Lucide Icons, Recharts, Framer Motion, Axios, date-fns |
| **Backend** | Node.js, Express.js, `@octokit/rest`, Axios, Prisma ORM, CORS, Morgan, Zod |
| **Database** | PostgreSQL / SQLite (via Prisma ORM) |
| **Deployment** | Docker, Docker Compose |

---

## Project Structure

```
DevPulse/
|-- server/                  # Node.js + Express REST API
|   |-- prisma/              # Prisma schema & SQLite/PostgreSQL configuration
|   |-- src/
|   |   |-- config/          # Database & GitHub API clients
|   |   |-- controllers/     # Auth, Repo, Analytics, Contributor, Report controllers
|   |   |-- services/        # GitHub API sync, Analytics, Health Scoring, Reports
|   |   |-- routes/          # Express route definitions
|   |   |-- middlewares/     # Token extraction & error handling
|   |   |-- index.js         # API Server Entry Point
|-- client/                  # React 18 + Vite Web App
|   |-- src/
|   |   |-- api/             # API client & endpoint definitions
|   |   |-- components/
|   |   |   |-- common/      # Navbar, Sidebar, StatCard, HealthBadge, Spinner
|   |   |   |-- dashboard/   # 7 Tab views (Overview, Commits, PRs, Issues, Devs, Health, Reports)
|   |   |   |-- charts/      # Punchcard Heatmap, Area, Bar, Donut, Radar charts
|   |   |   |-- modals/      # AuthModal, AddRepoModal, ContributorModal, ExportModal
|   |   |-- context/         # AuthContext, RepoContext, ThemeContext
|   |   |-- pages/           # DashboardPage
|-- docker-compose.yml       # Multi-container Docker setup
|-- package.json             # Root orchestration
|-- README.md
```

---

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Quickstart

1. **Clone the repository:**
   ```bash
   git clone https://github.com/yourusername/DevPulse.git
   cd DevPulse
   ```

2. **Install all dependencies:**
   ```bash
   npm run install:all
   ```

3. **Configure Environment Variables (Optional):**
   Copy `.env.example` in `server/`:
   ```bash
   cp server/.env.example server/.env
   ```

4. **Run the Development Server:**
   ```bash
   npm run dev
   ```
   - Client will open on `http://localhost:5173`
   - Backend API will run on `http://localhost:5000`

---

## API Endpoints

### Authentication & Rate Limits
- `POST /api/auth/verify-token` - Validates GitHub Personal Access Token
- `GET /api/auth/rate-limits` - Returns active GitHub API quota & reset timestamp
- `GET /api/auth/demo-user` - Returns demo session profile

### Repositories
- `GET /api/repos/popular` - Lists curated open-source repositories
- `GET /api/repos/search?q={query}` - Searches public repositories via GitHub REST API
- `GET /api/repos/bookmarks` - Lists bookmarked repositories
- `POST /api/repos/bookmarks/toggle` - Toggles repository bookmark

### Analytics & Metrics
- `GET /api/analytics/:owner/:repo` - Complete analytics bundle (overview, commits, PRs, issues, contributors, punchcard, health score)
- `GET /api/analytics/:owner/:repo/health` - Health score breakdown & actionable recommendations
- `GET /api/analytics/:owner/:repo/punchcard` - 7x24 commit punchcard matrix

### Contributors
- `GET /api/contributors/:owner/:repo` - Contributor leaderboard and productivity index
- `GET /api/contributors/:owner/:repo/:username` - Detailed individual contributor profile & rhythm

### Reports & Export
- `POST /api/reports/generate` - Generates activity summary report
- `GET /api/reports` - Lists generated reports
- `GET /api/reports/export?owner={owner}&repo={repo}&format={markdown|csv|json}` - Exports data stream

---

## Running with Docker Compose

To run DevPulse with PostgreSQL in Docker:
```bash
docker-compose up --build
```
Access the application at `http://localhost:5173`.

---

## License
MIT License. Created for developer productivity analytics.
"# DevPulse" 
"# DevPulse" 
