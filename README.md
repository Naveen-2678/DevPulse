<div align="center">

# ? DevPulse
### Developer Productivity & Repository Intelligence Analytics Platform

*Transform raw GitHub telemetry into actionable engineering velocity, code review health, and developer productivity insights.*

[![React](https://img.shields.io/badge/React_18-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![Prisma](https://img.shields.io/badge/Prisma_ORM-2D3748?style=for-the-badge&logo=prisma&logoColor=white)](https://www.prisma.io/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![GitHub API](https://img.shields.io/badge/GitHub_REST_API-181717?style=for-the-badge&logo=github&logoColor=white)](https://docs.github.com/en/rest)

[Key Features](#-key-features) ? [System Architecture](#-system-architecture) ? [Algorithms & Metrics](#-algorithms--metrics) ? [Tech Stack](#-tech-stack) ? [Quick Start](#-quick-start) ? [API Reference](#-api-reference)

</div>

---

## ?? Project Overview

**DevPulse** is a full-stack engineering analytics platform engineered to measure repository activity, pull request lifecycles, issue resolution speeds, and contributor impact. Built with a modern **React 18** client and a high-performance **Node.js/Express** backend powered by **Prisma ORM** and the **GitHub REST API**, DevPulse equips engineering leaders, maintainers, and teams with real-time visibility into developer velocity, code review bottlenecks, and repository health.

> **?? Resume / Portfolio Highlight:** Implemented algorithmic 0?100 repository health grading, composite developer productivity indexes, 7x24 commit punchcard matrix heatmaps, automated executive report generation (Markdown/CSV/JSON), and rate-limit-resilient API caching with graceful fallback telemetry.

---

## ? Key Features

### ?? 1. Executive Analytics & Health Audit
- **0?100 Repository Health Score:** Algorithmic evaluation grading repositories (`A+` to `D`) across 4 pillars: Commit Cadence, PR Review Speed, Issue MTTR, and Repository Hygiene.
- **Actionable Optimization Recommendations:** Automated diagnostics highlighting review bottlenecks (e.g., *"Average PR review latency is 3.8 days ? recommend automated reviewer assignment"*).
- **Repository Hygiene Checklist:** Automated audits for `README.md`, `LICENSE`, `CONTRIBUTING.md`, and CI/CD pipelines.

### ?? 2. Commit Analytics & 7x24 Punchcard Heatmap
- **7x24 Coding Rhythm Matrix:** Interactive 168-cell heatmap tracking team commit patterns across all hours of the week (detecting peak output vs. night-owl/weekend work).
- **Code Churn Analysis:** Visualizes line additions vs. deletions and computes net codebase growth and churn balance ratios.
- **Commit Timeline Feed:** Searchable commit log with author badges, branch indicators, and one-click SHA copying.

### ?? 3. Pull Request Review Velocity
- **PR Lifecycle Breakdown:** Distribution of merged, open, and closed pull requests.
- **Turnaround Latency Tracking:** Measures elapsed time between PR creation, first review, and merge completion.
- **PR Size Correlation:** Analyzes the velocity impact of small (<100 LOC), medium (100?500 LOC), and large (>500 LOC) pull requests on team review speed.

### ?? 4. Issue Resolution & MTTR Metrics
- **Mean Time to Resolution (MTTR):** Calculates the average resolution cycle for bug tickets and feature requests.
- **Aging Donut Distribution:** Categorizes backlog tickets into `<7d` (fast triage), `7?30d`, `30?90d`, and `>90d` (stale backlog).

### ?? 5. Developer Productivity & Contributor Matrix
- **Composite Productivity Score:** Weighted index evaluating commits, PR review participation, code churn impact, and merge rates.
- **Contributor Leaderboard:** Ranks top engineers with impact badges (`Elite`, `High Impact`, `Core Contributor`).
- **Competency Radar Maps:** 5-axis visual drilldown into individual developer strengths and work rhythms.

### ?? 6. Automated Reporting & Multi-Format Export
- **Automated Summary Generator:** Generates **Weekly Engineering Digests**, **Executive Summaries**, and **Developer Spotlights**.
- **Multi-Format Data Export:** One-click downloads to **Markdown** (for Slack/Notion), **CSV** data tables, and **JSON** payloads.

---

## ??? System Architecture

```
+-----------------------------------------------------------------------------------+
|                               DevPulse Web Client                                 |
|         React 18 ? Vite ? Tailwind CSS ? Lucide Icons ? Recharts ? Framer         |
+-----------------------------------------+-----------------------------------------+
                                          | HTTP REST API (Axios Interceptors)
                                          v
+-----------------------------------------------------------------------------------+
|                               DevPulse REST API                                   |
|                             Node.js ? Express.js                                  |
|                                                                                   |
|  +--------------------+  +-----------------------+  +--------------------------+  |
|  |  Auth Controller   |  |   Repo Controller     |  |     Analytics Engine     |  |
|  |  - Token Validator |  |   - Search & Bookmark |  |     - Turnaround & Churn |  |
|  |  - Rate-Limit Ping |  |   - Metadata Fetch    |  |     - 7x24 Punchcard     |  |
|  +--------------------+  +-----------------------+  +--------------------------+  |
|  +--------------------+  +-----------------------+  +--------------------------+  |
|  | Contributor Engine |  |  Health Score Engine  |  |    Reporting Service     |  |
|  | - Composite Index  |  |  - 4-Pillar Algorithm |  |    - Markdown/CSV/JSON   |  |
|  | - Competency Radar |  |  - Health Diagnostics |  |    - Automated Digests   |  |
|  +--------------------+  +-----------------------+  +--------------------------+  |
+-----------------------------------------+-----------------------------------------+
                    |                                           |
                    v                                           v
+-----------------------------------------+   +-------------------------------------+
|             Database Layer              |   |           GitHub REST API           |
|    Prisma ORM (PostgreSQL / SQLite)     |   |         @octokit/rest Client        |
|    - Dual Engine (Local Zero-Config)    |   |    - Rate-Limit Tracker (5k/hr)     |
|    - Schema Snapshots & Persistence     |   |    - Fallback Telemetry Simulator   |
+-----------------------------------------+   +-------------------------------------+
```

---

## ?? Algorithms & Metrics

### 1. Repository Health Scoring Algorithm
The overall health score $H \in [0, 100]$ is evaluated across 4 weighted dimensions:

$$H = S_{\text{activity}} (25) + S_{\text{PR}} (25) + S_{\text{Issues}} (25) + S_{\text{Hygiene}} (25)$$

| Component | Metric Evaluated | Scoring Criteria |
| :--- | :--- | :--- |
| **Commit Freshness (25%)** | 7-day & 30-day commit volume | $\ge 5$ commits/wk = $15\text{ pts}$, sustained cadence = $10\text{ pts}$ |
| **PR Review Speed (25%)** | Average turnaround time & merge ratio | $< 24\text{h} = 15\text{ pts}$, merge ratio $\ge 70\% = 10\text{ pts}$ |
| **Issue Resolution (25%)** | Mean Time to Resolution (MTTR) & closure rate | $\text{MTTR} \le 48\text{h} = 13\text{ pts}$, close ratio $\ge 60\% = 12\text{ pts}$ |
| **Hygiene & Standards (25%)** | Repository standards presence | `README` (6), `LICENSE` (6), `CONTRIBUTING` (6), CI/CD (7) |

### 2. Developer Productivity Composite Index
Individual impact scores $P \in [0, 100]$ evaluate balanced engineering contribution:

$$P = \min\left(40, \, C \times 3.5\right) + \min\left(35, \, M \times 7\right) + \min\left(25, \, \frac{A + D}{150}\right)$$

*Where $C = \text{Commits}$, $M = \text{Merged PRs}$, $A = \text{Additions}$, and $D = \text{Deletions}$.*

---

## ?? Tech Stack

| Domain | Technology | Purpose |
| :--- | :--- | :--- |
| **Frontend** | **React 18** | High-performance component-based user interface |
| **Build Tool** | **Vite** | Fast HMR and optimized production bundling |
| **Styling** | **Tailwind CSS** | Custom glassmorphism, responsive grid & dark mode |
| **Data Viz** | **Recharts** | Area, Bar, Donut, and Radar data visualizations |
| **Icons & UI** | **Lucide React** | Consistent SVG iconography |
| **Backend** | **Node.js & Express.js** | RESTful API routing, rate limiting & middleware |
| **API Client** | **@octokit/rest & Axios** | Authenticated GitHub REST API integration |
| **Database** | **PostgreSQL & Prisma ORM** | Type-safe schema modeling with SQLite local fallback |
| **DevOps** | **Docker & Compose** | Multi-container production deployment |

---

## ?? Quick Start

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher)
- [npm](https://www.npmjs.com/) (v9 or higher)

### 1. Clone & Install
```bash
git clone https://github.com/yourusername/DevPulse.git
cd DevPulse
npm run install:all
```

### 2. Configure Environment (Optional)
```bash
cp server/.env.example server/.env
```
*(DevPulse works out-of-the-box in zero-config mode with SQLite, but you can add your `GITHUB_TOKEN` or `DATABASE_URL` for PostgreSQL in `server/.env`)*.

### 3. Run Development Server
```bash
npm run dev
```
- **Frontend Dashboard:** `http://localhost:5173`
- **Backend REST API:** `http://localhost:5000`

---

## ?? API Reference

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Service health status and uptime |
| `POST` | `/api/auth/verify-token` | Validates GitHub PAT and checks rate-limit quota |
| `GET` | `/api/auth/rate-limits` | Returns remaining GitHub API requests and reset time |
| `GET` | `/api/repos/popular` | Curated list of popular open-source repositories |
| `GET` | `/api/repos/search?q={query}` | Search GitHub repositories by keyword, URL, or owner/repo |
| `GET` | `/api/analytics/:owner/:repo` | Full analytics payload (Overview, Commits, PRs, Issues, Devs, Health) |
| `GET` | `/api/analytics/:owner/:repo/health` | Dedicated 0?100 health score & recommendations |
| `GET` | `/api/analytics/:owner/:repo/punchcard` | 7x24 commit punchcard matrix data (168 cells) |
| `GET` | `/api/contributors/:owner/:repo` | Contributor leaderboard and productivity metrics |
| `POST` | `/api/reports/generate` | Generates automated engineering summary reports |
| `GET` | `/api/reports/export` | Multi-format export stream (`markdown`, `csv`, `json`) |

---

## ?? Docker Deployment

Run the complete full-stack environment (React + Express + PostgreSQL) with a single command:

```bash
docker-compose up --build
```
Access the application at `http://localhost:5173`.

---

## ?? License
This project is open-source and available under the [MIT License](LICENSE).
