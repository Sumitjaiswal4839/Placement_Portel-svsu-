# Prep-AI

The Ultimate Engineering Engagement Platform.

Prep-AI is a comprehensive platform designed to bridge the gap between students, faculty, and industry hiring partners. It provides students with coding practice, AI mock interviews, and career tracking, while empowering faculty and admins to manage placements and mentorship effectively.

## Features

- **Student Portal**: AI Mock Interviews, Code Submissions, Resume Building, Gamified Learning Leaderboard.
- **Faculty Portal**: Manage Drives, Mentorship, and Student Progress.
- **Admin Panel**: Complete oversight over users, broadcasts, and system statistics.
- **Real-time Synchronization**: Powered by Firebase Auth and Firestore.
- **Analytics & Logging**: Flask backend integration for metrics and error logging.

## Tech Stack

- **Frontend**: React 19, Vite, Tailwind CSS, Framer Motion, Lucide React
- **Backend Services**: Firebase (Auth, Firestore, Storage)
- **Analytics/Logging Server**: Python (Flask)

## Getting Started

### Prerequisites

- Node.js >= 18
- Python >= 3.8

### Installation

1. Clone the repository
2. Install frontend dependencies:
   ```bash
   npm install
   ```
3. Install backend dependencies (optional, for analytics/logging):
   ```bash
   cd backend
   pip install flask flask-cors firebase-admin
   ```

### Running the App

1. Start the React development server:
   ```bash
   npm run dev
   ```
2. Start the Flask backend (optional):
   ```bash
   cd backend
   python app.py
   ```

## Environment Variables

Make sure to configure your `.env` file correctly with your Firebase credentials. See `src/lib/firebase.js` for the required keys.

## Security and Secrets (Important)

- Do NOT commit service account JSON files or secret keys into the repository. A committed `serviceAccountKey.json` is a serious security risk.
- Use the provided `.env.example` as a template and populate secrets via environment variables or your CI secret store.
- For GitHub Actions, add secrets in the repository Settings → Secrets and ensure `SERVICE_ACCOUNT_JSON` and `SENTRY_DSN` are configured.

If you previously committed sensitive files (like `serviceAccountKey.json`), rotate those credentials immediately and remove them from your Git history. Example commands (run locally):

```bash
# Remove file and commit
git rm --cached backend/serviceAccountKey.json
git commit -m "remove committed service account"

# To remove from history (use with caution) - requires force push
# Use BFG or git-filter-repo for safer history rewrites.
```

## Running with Docker (local demo)

You can run the full stack locally using Docker Compose. Copy `.env.example` to `.env` and populate required vars (do NOT commit `.env`). Then:

```bash
docker-compose build
docker-compose up
```

This will expose the frontend on port `80` and backend on port `5000`.

## Demo Bundle

See the `demo/` folder for a small demo bundle including `seed_data.json`, a buyer integration guide, and a legal disclaimer. This is intended to help buyers run the prototype locally and integrate their own Firebase project.

## API Documentation

Interactive API docs are available via Swagger UI when the backend is running locally or in staging at `/apidocs`.

To install backend docs dependencies and view the docs locally:

```bash
pip install -r backend/requirements.txt
python backend/app.py
# then open http://localhost:5000/apidocs
```

## Rate Limiting

The backend supports rate limiting via `flask-limiter`. By default it uses an in-memory store (not shared across multiple workers). For production, configure a Redis-backed store and set `RATE_LIMIT_STORAGE_URI` or `REDIS_URL` in your environment.

Example `.env` entries (do NOT commit):

```
RATE_LIMIT_STORAGE_URI=redis://redis:6379/0
DEFAULT_RATE_LIMIT=200 per day
DEFAULT_RATE_LIMIT_HOURLY=50 per hour
```

When running via Docker Compose, you can add a Redis service and point `RATE_LIMIT_STORAGE_URI` to it.

