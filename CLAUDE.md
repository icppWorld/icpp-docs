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

## Releasing the docs

After each icpp-pro release, in a pull request into `main` (branch `release/X.Y.Z`):

1. `mkdocs.yml` nav: `- icpp-pro X.Y.Z: index.md` (the only version label;
   `docs/index.md` has none).
2. `docs/release-notes.md`: the release's row in the Changelog table.
3. A breaking change also gets `docs/migrating-to-X.Y.Z.md`.

After it has merged, from an up-to-date `main`: `make icp-deploy`, then
`make site-verify`.

## What runs where

`docs-build.yml` runs the strict build (`make mkdocs-build`, about a minute) on
every pull request and push to `main`; it is not a required check. It checks out
icpp-pro, icpp-candid and icpp-demos at the branch of the same name as the
pull request's when they have one, else main, so a change that spans repos is
tested as a whole. icpp-pro's `siblings-verify` runs the same build on its own
pushes. The build is light enough to run on the laptop; nothing else here is
heavy. The deploy to the IC is manual, from the laptop (`make icp-deploy`).

## Contributing

The review process is icpp-pro's: see the Contributing section of
`../icpp-pro/README.md` (`/code-review` and `/security-review` until clean
before each push; CodeRabbit on GitHub never blocks). A change that spans repos
uses the same branch name in each.

## Common Commands

| Command                 | Purpose                                             |
|-------------------------|-----------------------------------------------------|
| `make mkdocs-build`     | Build the site (the verification command)           |
| `make mkdocs-serve`     | Live preview at http://127.0.0.1:8100/              |
| `make site-build`       | Build + copy `.well-known` / `.ic-assets.json`      |
| `make icp-deploy`       | Deploy the site canister to the IC (mainnet)        |
| `make site-verify`      | Check the deployed site and its custom domain       |
| `make icp-deploy-local` | Deploy to a local network for a smoke test          |

Python deps: `pip install -r requirements.txt` (mkdocs +
mkdocs-include-markdown-plugin) in any Python env.
