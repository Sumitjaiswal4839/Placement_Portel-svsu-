# Demo Bundle for Prep-AI

This folder contains demo assets to help a buyer run the prototype locally.

Contents:
- `seed_data.json` — sample users and drives to pre-populate Firestore for demo.
- `buyer_integration_guide.md` — steps to connect your Firebase project and run the demo.
- `legal_disclaimer.md` — short legal notice explaining prototype status and buyer responsibilities.

Usage:
1. Copy `.env.example` to `.env` and populate values.
2. Optionally import `demo/seed_data.json` into Firestore (use `gcloud` or Firebase console).
3. Start the demo using Docker Compose:

```bash
docker-compose build
docker-compose up
```

