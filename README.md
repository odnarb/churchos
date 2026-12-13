<img src="apps/web/public/churchOS-logo.png" alt="churchOS" width="96">

# churchOS

A shared calendar, volunteer schedule and care follow-up list for churches.

[Apache 2.0 for original source code](#license) · Original artwork and branding reserved.

When a volunteer declines a Sunday assignment, who sees the gap? When someone asks for a call, who follows up? churchOS gives the people coordinating that work a place to see what still needs attention.

**Local demo · Feedback welcome**  
Use fictional people and situations. Sign-in and storage are designed for demonstrations, and notification delivery is simulated. Keep real congregation records and pastoral notes out of the demo and public issues.

[Try the demo](#try-the-demo) · [Give feedback](#help-shape-churchos) · [Build status](docs/STATUS.md) · [Roadmap](docs/product/ROADMAP.md)

## Walk through a week

| Start here | Try this with the sample church |
| --- | --- |
| Dashboard | Find an upcoming event with an unfilled serving role. |
| Calendar and serving | Open the event, assign a volunteer and check how the plan changes when they decline. |
| People and families | Look up a household and see how people connect to teams and groups. |
| Care and tasks | Assign a follow-up and check how the next person can tell it still needs attention. |

The [demo guide](docs/product/DEMO-SCRIPT.md) includes questions for a conversation with a ministry team.

## Try the demo

Use Node.js 22.13 or newer and npm 10 in a Bash-compatible shell. The default setup uses sample data on disk. You can leave Firestore unconfigured.

```bash
git clone https://github.com/odnarb/churchos.git
cd churchos
npm ci
npm run dev:api
```

Leave the API running on [localhost:4000](http://localhost:4000). Open a second terminal in the same repository and start the web app.

```bash
npm run dev:web
```

1. Open [the staff workspace](http://localhost:4173/app). If Vite selected a different port, append `/app` to the address it printed.
2. Pick a role under **Demo accounts** on the sign-in screen and sign in.
3. Check that the dashboard is connected to the mock API before trying changes. If sign-in fails, check the API terminal first.

The mock store writes to `data/runtime/mock-db.json`. Demo sessions persist across API restarts. To test the alternative Firestore backend, use `npm run dev:api:firestore` **instead of** `npm run dev:api` with your own local `k.json` service account file. Keep credentials and runtime data out of Git.

## Help shape churchOS

**For church staff and volunteers**  
[Share a workflow](https://github.com/odnarb/churchos/issues/new) that took too much coordination last week. Describe who needed to act, what information they needed and where the handoff broke down. Replace all identifying details with fictional examples.

**For developers**  
Start with a small reproducible issue. Include the demo role, steps, expected result and what happened. For work involving permissions, explain which roles should see the record and which should never learn it exists.

| Area | Responsibility |
| --- | --- |
| [Web](apps/web) | React and TypeScript staff workspace and volunteer response pages |
| [API](apps/api) | NestJS modules for church workflows, sessions, data access and audit history |
| [Shared](packages/shared) | Types and contracts used by the web app and API |

Run the relevant checks from the repository root.

```bash
npm run test:api
npm run test:web
npm run build:api
npm run build:web
```

## Project guide

- **Product** — [Scope](docs/product/CHURCHOS-V0.md), [weekly workflows](docs/product/CHURCHOS-MVP-FLOWS.md), [backlog](docs/product/CHURCHOS-BACKLOG.md), [decisions](docs/product/DECISIONS.md) and [validation questions](docs/product/VALIDATION.md).
- **Implementation** — [Architecture](docs/architecture/ARCHITECTURE.md), [API contract](docs/architecture/API-CONTRACT.md), [authentication](docs/architecture/AUTH-MODEL.md) and [changelog](CHANGELOG.md).
- **Design constraints** — Read the [kernel](docs/architecture/KERNEL.md), [visibility rules](docs/architecture/VISIBILITY.md) and [safeguarding model](docs/architecture/SAFEGUARDING.md) before extending access to church records.
- **Extensions** — [Plugin SDK](docs/architecture/PLUGIN-SDK.md), [sermon pipeline](docs/architecture/SERMON-CONTENT-PIPELINE.md) and [marketplace plans](docs/architecture/MARKETPLACE.md) describe future directions. Check [current status](docs/STATUS.md) for what works today.

Keep product decisions in [product docs](docs/product), technical contracts in [architecture docs](docs/architecture) and historical ideas in the [archive](docs/archive). Update the status document when implementation changes.

<details>
<summary>Maintainer tools for supervised demos</summary>

The optional `npm run dev:web:public` and `npm run pm2:web:public:start` scripts depend on a separate host-specific service wrapper. They are unnecessary for local setup. The wrapper records its temporary URL in `.runtime/public/churchos-web.json`.

</details>

## License

churchOS’s original source code, including the web app, API, shared types, tests and build tools, is licensed under the [Apache License, Version 2.0](LICENSE) (`Apache-2.0`).

**Creative assets.** All rights reserved in the project’s original artwork, illustrations, design mockups, logos and branding. These materials are outside the Apache license, including when embedded in source files. If you redistribute a fork, replace them with your own assets or obtain separate permission unless another right or license already permits your use.

**Third-party materials.** Third-party code, fonts, data and other assets retain their respective licenses and attribution requirements.
