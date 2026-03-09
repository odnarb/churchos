# Local Firestore

`churchOS` can now run against Firestore locally for demos.

## Scope

- local laptop only
- no GCP deployment setup yet
- service account key stays on disk and out of git

## Expected Key File

- repo-root key path: `./k.json`
- already ignored by git

You can also point somewhere else with:

- `FIRESTORE_SERVICE_ACCOUNT_PATH`
- or `GOOGLE_APPLICATION_CREDENTIALS`

## Run With Firestore

API:

```bash
cd /home/brandon/churchos
npm run dev:api:firestore
```

Web:

```bash
cd /home/brandon/churchos
npm run dev:web
```

## Optional Variables

- `CHURCHOS_DATA_MODE=firestore`
- `FIRESTORE_SERVICE_ACCOUNT_PATH=./k.json`
- `FIRESTORE_PROJECT_ID=<project-id>`
- `FIRESTORE_DATABASE_ID=<database-id>`
- `CHURCHOS_FIRESTORE_COLLECTION=runtime`
- `CHURCHOS_FIRESTORE_DOCUMENT=churchos-local`

## Current Design

The existing store API still works the same way.
Only the persistence backend changes:

- default mode: local mock JSON file
- Firestore mode: local Firestore-backed runtime snapshot

This is intentional for speed.
It gets local demos onto Firestore without taking on deployment or full production data modeling yet.
