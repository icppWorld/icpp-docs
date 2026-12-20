SHELL := /bin/bash

# The icp.yaml environment to deploy to: `local` to smoke test, `ic` for the
# live site.
ENVIRONMENT ?= ic

# The identity to deploy as. Must be a controller of the docs canister
# ja23a-jiaaa-aaaag-abf3q-cai. Read from `.icp-identity`, which is per
# developer and never committed - hardcoding a name here only works for
# whoever happened to write it. Override with `make icp-deploy IDENTITY=foo`.
# ("\043" is octal for the comment character: a literal one here would start
#  a Makefile comment and swallow the rest of the $(shell ...) call.)
IDENTITY ?= $(shell awk 'NF && substr($$1,1,1) != "\043" {print $$1; exit}' .icp-identity 2>/dev/null)

# Fail early and clearly rather than letting `icp deploy --identity ""` run.
.PHONY: require-identity
require-identity:
	@test -n "$(IDENTITY)" || { \
	  echo "ERROR: no deploy identity configured."; \
	  echo "Put the name of your IC identity on a line in .icp-identity"; \
	  echo "(the file is git-ignored). Your identities:"; \
	  icp identity list 2>/dev/null | sed 's/^/    /'; \
	  exit 1; }

# Serve on port 8100 to avoid conflicts with other apps
.PHONY: mkdocs-serve
mkdocs-serve:
	mkdocs serve --dev-addr localhost:8100

.PHONY: mkdocs-build
# --strict: a warning fails the build. An include whose `// docs start:` marker
# is gone in icpp-pro or icpp-demos is only a warning otherwise, and the page
# would silently lose its snippet.
mkdocs-build:
	mkdocs build --strict --no-directory-urls

# Builds the site & copies in the files that keep the custom domain working.
# `.ic-assets.json` is what stops the asset canister sync from ignoring the
# hidden `.well-known` directory - without it the custom domain stops resolving.
.PHONY: site-build
site-build:
	@echo "--------------------------------------------------"
	@echo "Building the site..."
	$(MAKE) --no-print-directory mkdocs-build
	@echo "--------------------------------------------------"
	@echo "Copying the custom-domain registration info..."
	cp -r domain-info/.well-known site/
	cp domain-info/.ic-assets.json site/
	@echo "--------------------------------------------------"
	@echo "Fetching the download statistics for the home page..."
	python scripts/download_stats.py site/download-stats.json

# Deploy to the IC. `--identity` applies to this command only, so unlike the
# old dfx flow there is no global identity to switch and reset afterwards.
.PHONY: icp-deploy
icp-deploy: require-identity site-build
	@echo "--------------------------------------------------"
	@echo "Deploying the site as identity '$(IDENTITY)' to environment '$(ENVIRONMENT)'..."
	icp deploy --environment $(ENVIRONMENT) --identity $(IDENTITY) --yes
	@echo "--------------------------------------------------"
	@echo "Done, view it at:"
	@echo  "https://icpp-pro.onicai.com/"
	@echo  "https://ja23a-jiaaa-aaaag-abf3q-cai.icp0.io/"
	@echo "--------------------------------------------------"
	@echo "Now run: make site-verify"

# Checks the deployed site: the canister serves the page and the custom-domain
# registration file, and the custom domain answers. Fails on the first miss.
SITE_CANISTER_URL := https://ja23a-jiaaa-aaaag-abf3q-cai.icp0.io
SITE_URL := https://icpp-pro.onicai.com
.PHONY: site-verify
site-verify:
	curl -sSfL --max-time 60 -o /dev/null $(SITE_CANISTER_URL)/
	curl -sSfL --max-time 60 $(SITE_CANISTER_URL)/.well-known/ic-domains | tr -d '\r' | grep -qxF 'icpp-pro.onicai.com' \
	  || { echo "ERROR: .well-known/ic-domains is not served as expected"; exit 1; }
	curl -sSfL --max-time 60 -o /dev/null $(SITE_URL)/
	@# the release just deployed is the one served: its label from the nav
	label=$$(sed -n 's/^ *- \(icpp-pro [0-9][^:]*\): index.md/\1/p' mkdocs.yml | head -1); \
	  test -n "$$label" && curl -sSfL --max-time 60 $(SITE_CANISTER_URL)/ | grep -qF "$$label" \
	  || { echo "ERROR: the served site does not show '$$label'"; exit 1; }
	@echo "site-verify: OK"

# Smoke test the whole deploy on a project-local replica first. Its gateway
# takes an ephemeral port, so it never collides with another project.
.PHONY: icp-deploy-local
icp-deploy-local: site-build
	icp network start --background
	icp deploy --environment local --yes
	@echo "--------------------------------------------------"
	@echo "Checking that .well-known/ic-domains is served..."
	@CID=$$(icp canister status canister_icppWorld --environment local --json \
	        | python -c "import json,sys; print(json.load(sys.stdin)['id'])"); \
	 PORT=$$(icp network status --environment local --json \
	        | python -c "import json,sys; print(json.load(sys.stdin)['gateway_url'].rstrip('/').rsplit(':',1)[-1])"); \
	 curl -s -H "Host: $$CID.raw.localhost" "http://127.0.0.1:$$PORT/.well-known/ic-domains"

.PHONY: icp-stop-local
icp-stop-local:
	icp network stop
