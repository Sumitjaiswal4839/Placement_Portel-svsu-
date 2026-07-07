# Buyer Integration Guide

This guide explains how to connect your Firebase project and run the Prep-AI prototype.

1. Create or choose a Firebase project and enable Auth, Firestore, and Storage.
2. Create a Firebase service account key (JSON). Do NOT commit this file to the repository.
3. Decide how you'll provide the service account to the backend:
   - Set `SERVICE_ACCOUNT_JSON` in environment variables (CI secret) with the raw JSON string.
   - OR mount the JSON file on the server and set `SERVICE_ACCOUNT_PATH` to the file path.
4. Update the frontend env variables (use Vite `VITE_` prefix):
   - `VITE_FIREBASE_API_KEY`
   - `VITE_FIREBASE_AUTH_DOMAIN`
   - `VITE_FIREBASE_PROJECT_ID`
   - `VITE_FIREBASE_STORAGE_BUCKET`
   - `VITE_API_BASE_URL`
5. For production, configure a secrets manager (GitHub Secrets, Azure Key Vault, etc.) and do not store secrets in repo.

Demo quickstart (local):
- Copy `.env.example` to `.env` and fill values.
- Start demo:

```bash
docker-compose build
docker-compose up
```

After startup:
- Frontend: http://localhost
- Backend: http://localhost:5000

Notes:
- This bundle is a prototype. Replace data and credentials before using in production.
