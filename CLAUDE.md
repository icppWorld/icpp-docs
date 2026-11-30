# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with
code in this repository.

## Project Overview

icpp-docs is the MkDocs source of https://icpp-pro.onicai.com (readthedocs theme
with `custom_theme/` overrides, deployed as an IC asset canister).

This repo is part of the icpp-pro repo family. The feature-development and
release process lives in `../icpp-pro/README-feature-guide.md` — Ceremony 5
(Document) says what to add here when icpp-pro gains a capability.

## The include coupling (the thing to never break blindly)

Pages pull real source files from sibling checkouts by relative path:

```
{%include "../../icpp-pro/src/icpp/ic/icapi/ic_api.h" start=... end=...%}
{%include "../../icpp-demos/canisters/api_reference/src/demo_....cpp"%}
```

The `start=`/`end=` anchors are the `// docs start: <name>` /
`// docs end: <name>` comments inside icpp-pro's headers. So the build
requires `icpp-pro` (with nested `icpp-candid`) and `icpp-demos` cloned as
siblings, at compatible commits — and a moved or renamed marker breaks
`make mkdocs-build` loudly. That failure is the feature: icpp-pro's
`make siblings-verify-api` runs the build here as a cheap coupling check.

## Where things go

- `docs/api-reference.md` — the API reference; a new IC_API capability gets a
  `####` section with an include snippet (the `## IC_API` section, around
  line 914).
- `docs/release-notes.md` — one line per capability, per release.
- Release version labels: `mkdocs.yml` nav (`- icpp-pro X.Y.Z: index.md`) and
  `docs/index.md`.
- Breaking changes (rare; see the feature guide's compatibility rule) get a
  `docs/migrating-to-X.Y.Z.md`.

## Common Commands

| Command                 | Purpose                                             |
|-------------------------|-----------------------------------------------------|
| `make mkdocs-build`     | Build the site (the verification command)           |
| `make mkdocs-serve`     | Live preview at http://127.0.0.1:8100/              |
| `make site-build`       | Build + copy `.well-known` / `.ic-assets.json`      |
| `make icp-deploy`       | Deploy the site canister to the IC (mainnet)        |
| `make icp-deploy-local` | Deploy to a local network for a smoke test          |

Python deps: `pip install -r requirements.txt` (mkdocs +
mkdocs-include-markdown-plugin) in any Python env.
