# socket-pr-comments-demo

A tiny Express app whose only job is to show off [Socket](https://socket.dev)'s GitHub **pull request comments**.

Socket's GitHub App watches for changes to dependency manifests (here, `package.json`). When a PR adds or changes a dependency, Socket scans the new package(s) and posts a comment on the PR: a diff summary of the added dependency plus, when the org's security policy flags something, an expandable list of alerts. It also publishes two checks per PR (`Socket Security: Pull Request Alerts` and `Socket Security: Project Report`).

## The demo PRs

The `main` branch ships with a single clean dependency (`express`). Each PR adds one more dependency, pinned to a version chosen to exercise a different kind of Socket finding:

| PR | Package added | What Socket posts |
|----|---------------|-------------------|
| [#1](../../pull/1) | `lodash@4.17.20`     | **High CVE** — code injection via `_.template` |
| [#2](../../pull/2) | `bcrypt@5.0.0`       | **Medium** — a *transitive* dependency (`are-we-there-yet`) deprecated by its maintainer |
| [#5](../../pull/5) | `handlebars@4.0.0`   | **Critical + High CVEs** (prototype pollution → RCE) plus behavioral signals (`eval`, filesystem, env vars) — the richest comment of the set |
| [#6](../../pull/6) | `minimist@1.2.0`     | **Critical CVE** — prototype pollution |

### Also worth a look: the clean verdicts

[#3](../../pull/3) (`ua-parser-js@0.7.29`) and [#4](../../pull/4) (`node-ipc@9.2.2`) are closed. They were a reminder that "famous malware" versions don't stay flagged forever: the compromised artifacts were pulled from npm after their incidents, so Socket scans those exact versions clean today (all-100 scores, no alert block). Good examples of what a no-finding diff comment looks like.

## Running it

```bash
npm install
npm start
# -> http://localhost:3000
```

> The demo PRs intentionally reference packages with known issues. They exist to exercise Socket's scanning, not to be installed and run.
