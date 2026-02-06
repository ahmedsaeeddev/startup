# Startup Courier Portal (React + Firebase)

Initial production-oriented scaffold for a courier platform with:
- Public site
- Customer/Merchant dashboard
- Admin dashboard
- Rider app scaffold

## Monorepo layout

- `packages/frontend` - React + TypeScript web app
- `packages/rider` - Rider PWA scaffold
- `packages/functions` - Firebase Cloud Functions (TypeScript)
- `infra` - Firebase config, rules, indexes, design tokens
- `tests` - shared automated test suites (placeholder)

## Quick start

```bash
npm install
npm run dev:frontend
```

## Required env vars (frontend)

Create `packages/frontend/.env.local`:

```bash
VITE_FIREBASE_API_KEY=TODO
VITE_FIREBASE_AUTH_DOMAIN=TODO
VITE_FIREBASE_PROJECT_ID=TODO
VITE_FIREBASE_STORAGE_BUCKET=TODO
VITE_FIREBASE_MESSAGING_SENDER_ID=TODO
VITE_FIREBASE_APP_ID=TODO
VITE_DEMO_ROLE=customer
```

## Firebase local emulators

```bash
firebase emulators:start --config firebase.json
```

## Deploy (manual)

```bash
npm run build
firebase deploy --config firebase.json
```

## Notes

- Shipment timeline writes should happen through callable functions only.
- Replace scaffold auth hook with Firebase auth + custom claims before production.
- Stripe integration and secure payment intents should be implemented in Cloud Functions.
