# 01: Docker + Secrets (10 min)

**Prompt:** Walk through this Dockerfile and compose file — what would you change before prod?

## Planted issues

- `ARG`/`ENV` API key — secret baked into image layers
- `COPY . .` before `npm install` — bad layer cache
- `npm install` — use `npm ci --omit=dev`; copy `package*.json` first
- `node:20:latest`, single-stage, runs as root, no healthcheck
- Secrets in compose `environment` and `build.args`
- Bind mount `.:/app` — dev pattern, not prod

## Look for

- Build-time vs runtime secrets (K8s secrets, SSM, deploy-time inject)
- Multi-stage build, non-root user, `.dockerignore`
- Verify with `docker history`, CI image scan

## Follow-ups

1. Where should secrets enter the pipeline?
2. How would this look in Kubernetes?
