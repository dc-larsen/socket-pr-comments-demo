# socket-pr-comments-demo

A tiny Express app whose only job is to show off [Socket](https://socket.dev)'s GitHub **pull request comments**.

Socket's GitHub App watches for changes to dependency manifests (here, `package.json`). When a PR adds or changes a dependency, Socket scans the new package(s) and posts a comment on the PR summarizing any supply-chain risks it finds, alongside a check run.

## How the demo works

The `main` branch ships with a single clean dependency (`express`). Each demo PR adds one more dependency, pinned to a specific version chosen to trigger a different class of Socket alert:

| PR | Package added | What Socket flags |
|----|---------------|-------------------|
| 1  | `lodash@4.17.20`       | Known CVEs (prototype pollution, command injection) |
| 2  | `bcrypt@5.0.0`         | Install scripts + network access during install |
| 3  | `ua-parser-js@0.7.29`  | Malware (the October 2021 compromised release) |
| 4  | `node-ipc@9.2.2`       | Protestware / supply-chain sabotage |

Open each PR and watch Socket comment with the relevant findings.

## Running it

```bash
npm install
npm start
# -> http://localhost:3000
```

> Note: the demo PRs intentionally reference packages with known issues. They exist to exercise Socket's scanning, not to be installed and run.
