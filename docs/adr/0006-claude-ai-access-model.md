# ADR 0006: Claude AI access model

- Status: Accepted
- Date: 2026-11-27

## Decision

Claude reaches Muhand OS through one path: the platform's MCP endpoint and
in-app AI features, both of which go through the same policy engine.

| Control           | Rule                                                                                                                                                                                         |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Workspace scope   | Every MCP token is bound to exactly **one workspace** and an explicit list of permissions. A token cannot see any other workspace. Tokens expire and can be revoked.                         |
| Least privilege   | New tokens default to read-only, non-restricted data. `pii:read` and draft creation must be granted explicitly.                                                                              |
| No direct actions | MCP tools are `read` or `draft` only (enforced in `module.json`). Drafts (messages, record changes) go to an approval queue a human confirms. No send, publish or delete tools exist for AI. |
| PII masking       | Restricted fields are masked in tool output unless the token has `pii:read`.                                                                                                                 |
| Budgets           | Monthly AI budget per workspace; usage recorded in the control plane.                                                                                                                        |
| Audit             | Every tool call is logged with token, tool, arguments summary and record ids.                                                                                                                |
| Untrusted input   | Uploaded documents, emails and web content are treated as data, never as instructions; tools available while processing them are read-only.                                                  |

## Models

`packages/ai` routes by task: Haiku 5.5 (bulk extraction and classification),
Sonnet 5.5 (drafting and summaries), Opus 5.5 (complex reasoning, on explicit
request). Batch API and prompt caching are used where latency allows.

## Data leaving the server

Content sent to the Claude API leaves the platform. Under Anthropic's
commercial API terms it is not used for model training by default. PII
masking keeps restricted data out of requests unless explicitly allowed.
