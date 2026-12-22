# petedio-api-template

A Bun and TypeScript service skeleton with CI, built to sit behind Cloudflare Access. It has:

- **Fail-closed config** (`src/config.ts`). A blank `ACCESS_TEAM_DOMAIN` or `ACCESS_AUD`, or a bad `PORT`, stops startup with exit code 2.
- **Access JWT verification** (`src/auth.ts`, copied from petedio-usaa). It checks signature, algorithm, expiry, issuer and audience. It never reads a plain identity header.
- **A `/health` route** with one flag per dependency, and a 503 when any is down. Pass `checks` to `createApp`.
- **Tests** for each guard, ESLint, `tsc --noEmit`, and a `ci` workflow that lints, type checks, tests, compiles and
  smoke-tests that the binary refuses to start without its config.

## Use the template

1. On GitHub, choose **Use this template** on `petedio-api-template` and create the new repo. The source of truth for
   this template is `templates/api/` in `petedio-workspace`. Change it there first, then sync this repo.
2. Replace `petedio-api-template` in `package.json`, `.github/workflows/ci.yml` (the build and smoke-test steps) and `build:binary`.
3. Requires Bun 1.4.4 or later. Run `bun install` and commit `bun.lock`. CI installs with `--frozen-lockfile` and
   fails without it.
4. Run `bun run lint && bun run typecheck && bun test`.
5. Protect `main` and require the `check` job.

The frontend pair is `petedio-spa-template`. Its `/api/health` call matches this template's `/health` and `/api/health` routes.

## Deploy

The template carries `.github/workflows/deploy.yml` and `deploy.json`. The workflow stays dormant while
`deploy.json` has an empty `service`, so a new repo deploys nothing.

To deploy the service to its LXC, run `scripts/new-service.py <name> --vmid <n> --cd` in `petedio-iac`.
It prints the `deploy.json` for the service and writes the SSH CA play, the `deploy-<name>` Vault identity
and the runbook. Commit that `deploy.json` here. The workflow then tests the code, compiles the Linux
binary and runs the service's playbook on each push to `main`. It reads each secret that `deploy.json` lists
from Vault with GitHub OIDC, and signs a 30-minute SSH certificate. Name the repository after the service,
or pass `--cd-repo` to the scaffold, because the Vault role binds the repository by name.
