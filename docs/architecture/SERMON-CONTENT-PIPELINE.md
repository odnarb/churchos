# Sermon Content Pipeline Plugin

## Purpose

Define the first proof plugin for the ChurchOS platform architecture.

The Sermon Content Pipeline is not part of the current v0 ministry-operations
wedge. It is the planned Phase 4 plugin that should prove the plugin runtime,
event bus, background jobs, storage, AI workflows, exports, and marketplace
packaging work in practice.

## Positioning

This plugin turns sermon media into reusable ministry content.

Inputs:

- sermon video
- sermon audio
- sermon metadata
- optional speaker, series, scripture, and date fields

Outputs:

- transcript
- sermon summary
- devotional
- blog post
- social clips
- podcast notes
- reusable content export bundle

## Why This Plugin First

The plugin exercises many platform capabilities without touching the most
sensitive pastoral-care records first.

It demonstrates:

- plugin installation and enablement
- declared permissions
- media storage
- background jobs
- AI processing
- event emission and subscription
- exportable plugin data
- marketplace packaging
- runtime compatibility declarations

## Core Boundaries

The plugin should not become core unless real adoption proves that sermon
content is essential to the default ChurchOS install.

Core provides:

- identity
- tenant context
- permissions
- visibility rules
- plugin runtime
- storage contracts
- event bus
- audit hooks

The plugin owns:

- sermon media records
- transcript records
- generated content outputs
- clip metadata
- export bundles
- job status
- provider configuration

## Events

Expected emitted events:

- `sermon.media_uploaded`
- `sermon.transcript_started`
- `sermon.transcript_completed`
- `sermon.summary_created`
- `sermon.devotional_created`
- `sermon.blog_post_created`
- `sermon.social_clip_created`
- `sermon.export_created`

Expected subscribed events:

- `plugin.enabled`
- `plugin.disabled`
- `storage.object_created`

## Permissions

Initial permissions:

- `sermons.read`
- `sermons.write`
- `sermons.upload`
- `sermons.process`
- `sermons.publish`
- `sermons.export`
- `sermons.configure`

## Visibility Defaults

Sermon records default to `team` while being prepared.

Published outputs may become `public` only after an authorized user publishes
them.

Generated drafts, transcripts, and clips should not be public by default.

## Runtime Requirements

Local:

- supported for small media files and mocked AI providers

Docker:

- supported for local processing and self-hosted deployments

Hosted:

- supported with managed storage, queues, and configured AI providers

The plugin must declare when a processing mode requires hosted infrastructure.

## Success Criteria

The plugin proves the platform architecture when:

- it installs and enables without custom core code
- it declares permissions, routes, storage, jobs, and event handlers
- media upload produces transcript and generated output records
- jobs can fail, retry, and expose status safely
- output data can be exported
- disabling the plugin stops processing without deleting data
- removing the plugin requires explicit data deletion confirmation

## Non-Goals

- replacing sermon hosting platforms
- publishing directly to every social network in the first version
- making AI output public without human review
- coupling core ChurchOS workflows to sermon content
