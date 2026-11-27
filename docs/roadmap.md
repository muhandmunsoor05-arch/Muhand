# Roadmap

Each phase ends with a demo and pushed code. Steps marked **approval** are not
taken without the owner's explicit go-ahead.

| Phase                        | Scope                                                                                                                                                                                          | Approval gates                                                                |
| ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| **0. Foundation** ✅         | Monorepo, ADRs, dev Postgres (Docker + no-Docker), CI, module contract and validation                                                                                                          | Repo creation, dev installs in the cloud container (approved)                 |
| **1. Core platform**         | Control-plane schema, Better-Auth (2FA, invitations), workspace provisioning (DB + role per workspace), roles and permissions, kernel entities, central dashboard v1, audit log, `migrate-all` | none (built and tested in the dev container)                                  |
| **2. Education module**      | Students and leads pipeline, universities, programmes, intakes, applications, document checklists in restricted storage, follow-ups, CSV / Google Sheets import, pipeline dashboard and KPIs   | **approval** to read the owner's Google Sheets or Drive for test imports      |
| **3. Claude integration**    | MCP endpoint, workspace-scoped tokens, PII masking, draft and approval queue, budgets, brochure-to-programme extraction                                                                        | **approval** to add an Anthropic API key                                      |
| **4. Hardening and go-live** | Security review, encrypted per-database backups and a restore test, monitoring, production Compose + Caddy, deployment, real data import                                                       | **approval** to purchase VPS, domain and R2; deploy; import real student data |
| Later                        | E-commerce (a workspace per store), Marketing, Academic, BI                                                                                                                                    | each separately                                                               |

## Phase 0 deliverables

- pnpm + Turborepo monorepo with strict TypeScript, Biome, Vitest
- Next.js platform skeleton with `/api/health` and a worker entry point
- `module-sdk`: `module.json` schema with security rules enforced, plus tests
  that validate every committed manifest
- Education module contract (`status: planned`) and module template
- `workspace-runtime`: safe workspace database and role naming, plus tests
- `policy`: roles and sensitivity tiers, plus tests
- Docker Compose dev stack and a no-Docker local Postgres script
- GitHub Actions CI: lint, typecheck, test, build
- ADRs 0001–0006
