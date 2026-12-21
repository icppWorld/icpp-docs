# icpp-docs

This repository contains the documentation for icpp:

- We use [MkDocs](https://www.mkdocs.org/getting-started/) to write in all Markdown
- The site is hosted at https://icpp-pro.onicai.com

Before editing any docs, please read the [MkDocs Getting Started guide](https://www.mkdocs.org/getting-started/).

# Setup

```bash
# clone this repo and its siblings next to each other. The pages include
# source files of icpp-pro, icpp-candid (nested in icpp-pro) and icpp-demos
git clone https://github.com/icppWorld/icpp-docs
git clone https://github.com/icppWorld/icpp-demos
git clone https://github.com/icppWorld/icpp-pro
git clone https://github.com/icppWorld/icpp-candid icpp-pro/icpp-candid
cd icpp-docs
```

`icpp-docs` is using the Python package MkDocs, and we use [MiniConda](https://docs.conda.io/en/latest/miniconda.html) for dependency isolation:

```bash
# create & activate a MiniConda environment
conda create --name icpp-docs python=3.11
conda activate icpp-docs
```

Install the dependencies:

```bash
pip install -r requirements.txt

# Verify it works
mkdocs --version
> mkdocs, version 1.5.3 from ...
```

# Edit the docs

MkDocs comes with a built-in dev-server that lets you preview the documentation as you work on it. Make sure you're in the `docs` directory, where the `mkdocs.yml` configuration file is located, and then start the server with the command:

```bash
conda activate icpp-docs
make mkdocs-serve
```

Open up http://127.0.0.1:8100/ in your browser, and the documentation will update as you edit the markdown files.

The download chart on the home page reads `download-stats.json`, which only `make site-build`
writes, so the dev-server shows "not available" there. To preview the chart, run these
from the repository root: `make site-build`, then `python -m http.server -d site 8101`.

# Deploy to IC

The docs must be in sync with the `icpp-pro` released to PyPI. The checklist
for a release is in `CLAUDE.md` ("Releasing the docs"): update the version
label in `mkdocs.yml` and the release notes, in a pull request into `main`.
After it has merged, deploy from an up-to-date `main`.


Build the site with the command:

```bash
conda activate icpp-docs
make mkdocs-build
```

This will create a new directory, named `site`, containing the static HTML site to deploy.

Then deploy with the command:

```bash
conda activate icpp-docs
make icp-deploy
```

This builds the site, copies in the custom-domain registration files, and
deploys with `icp deploy --environment ic --identity <name> --yes`, as the identity
named in `.icp-identity`.

Smoke test it on a project-local replica first if you want:

```bash
make icp-deploy-local   # deploys & checks that .well-known/ic-domains is served
make icp-stop-local
```

## Asset canister permissions

The asset canister has its **own** permission system, separate from the canister
controllers. Being a controller is *not* enough to publish the site - the sync step
calls `create_batch`, which needs the `Prepare` permission, and fails with:

```
reject message Caller does not have Prepare permission, error code Some("IC0406")
Error: Canister(s) ["canister_icppWorld"] failed to sync.
```

Currently permitted:

| permission | principal | identity |
| ---------- | --------- | -------- |
| `Prepare`  | `chfec-vmrjj-...-nezv4-2ae` | `icpp-llm` |
| `Commit`   | `hotii-h2nft-...-gxyig-vae` | `icpp` (original deployer) |
| `Commit`   | `chfec-vmrjj-...-nezv4-2ae` | `icpp-llm` |

To let another identity deploy, grant it **both** `Prepare` and `Commit` (a
controller may do this - controllers count as managers):

```bash
PRINCIPAL=$(icp identity principal --identity <name>)

# dry run first - the canister validates without changing anything
icp canister call canister_icppWorld validate_grant_permission \
  "(record {permission = variant {Prepare}; to_principal = principal \"$PRINCIPAL\"})" -e ic

icp canister call canister_icppWorld grant_permission \
  "(record {permission = variant {Prepare}; to_principal = principal \"$PRINCIPAL\"})" -e ic
icp canister call canister_icppWorld grant_permission \
  "(record {permission = variant {Commit}; to_principal = principal \"$PRINCIPAL\"})" -e ic
```

Check who is permitted, and revoke, with:

```bash
icp canister call canister_icppWorld list_permitted \
  '(record { permission = variant { Prepare } })' -e ic
icp canister call canister_icppWorld revoke_permission \
  "(record {permission = variant {Prepare}; to_principal = principal \"$PRINCIPAL\"})" -e ic
```

Note this is why the pre-icp-cli deploy target switched the global dfx identity to
`icpp` and back: `icpp` was the only principal with asset-canister permissions.
`icpp-llm` has been granted them, so `make icp-deploy` now works with the
per-command `--identity` and no global switching.

`main` is protected: every change, a release too, goes into it by pull request.
CI (`docs-build`) runs the strict build on each one. Deploy after the merge, then
check the deployed site with `make site-verify`.

# Google Analytics

The site's tag is set in `mkdocs.yml` (`theme.analytics.gtag`). Access the GA4 property
(account `icpp`, property `icpp-docs`) at https://analytics.google.com/

# Appendix: Custom Domain `icpp-pro.onicai.com`

Set up in Nov 2026, when `icpp.world` was not renewed.

DNS records at netfirms, the same as for the other `onicai.com` sites:

| Type  | Name                                  | Content                                       |
|-------|---------------------------------------|-----------------------------------------------|
| CNAME | `icpp-pro.onicai.com`                 | `icpp-pro.onicai.com.icp1.io`                 |
| TXT   | `_canister-id.icpp-pro.onicai.com`    | `ja23a-jiaaa-aaaag-abf3q-cai`                 |
| CNAME | `_acme-challenge.icpp-pro.onicai.com` | `_acme-challenge.icpp-pro.onicai.com.icp2.io` |

The domain is listed in `domain-info/.well-known/ic-domains`, which `make icp-deploy`
uploads. Register it with the IC after the deploy. These calls need no identity:

```bash
curl -s https://icp0.io/custom-domains/v1/icpp-pro.onicai.com/validate   # "validation_status":"valid"
curl -s -X POST https://icp0.io/custom-domains/v1/icpp-pro.onicai.com     # register
curl -s https://icp0.io/custom-domains/v1/icpp-pro.onicai.com             # until "registration_status":"registered"
```

Until `icpp.world` expired on Nov 5, 2026, `ic-domains` also listed `docs.icpp.world`, so
both addresses worked. On Nov 11, 2026 it was removed from `ic-domains`, deployed, and its
registration deleted with
`curl -s -X DELETE https://icp0.io/custom-domains/v1/docs.icpp.world`.
