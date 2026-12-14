![Relay — Every handoff leaves a trace](cover.svg)

# Relay · Support agent orchestration

[**Launch interactive demo ↗**](https://georgeyahontov.github.io/relay-agent-orchestrator/) · [Workflow](relay.ts) · [Evaluation](evaluate.ts) · [Tests](relay.test.ts)

![Verify Relay](https://github.com/GeorgeYahontov/relay-agent-orchestrator/actions/workflows/check.yml/badge.svg)

Two customers say they paid twice. **A1** has two settled charges. **B2** has a settled charge and a pending authorization. Open the replay and compare which evidence sends A1 to an operator while B2 gets a draft.

Relay is a TypeScript experiment in delegating two narrow decisions to a local LLM. The router selects a data source. A second model call selects an approved reply template. Application code checks both choices and supplies the facts. No step can send a message or issue a refund.

## Follow a ticket

```mermaid
flowchart LR
  A[Ticket] --> B{Order ID?}
  B -->|Missing| C[Ask for ID]
  B -->|Present| D[Router]
  D --> E[Ledger or tracking]
  E --> F{Evidence check}
  F -->|Missing or duplicate| G[Human review]
  F -->|Pass| H[Template selector]
  H -->|Allowed| I[Render draft]
  H -->|Invalid| G
  D -->|Unknown| G
```

## Run in under a minute

Use Node.js 24. No package installation or API key is needed.

```sh
git clone https://github.com/GeorgeYahontov/relay-agent-orchestrator.git
cd relay-agent-orchestrator
npm test
npm run evaluate
npm run demo
```

Open **demo.html** in a browser. The hosted replay uses deterministic rules and synthetic data. It makes no model requests.

## Compare a local model

With Ollama running on localhost and a model installed, replace the example model name with yours.

```sh
MODEL=qwen2.5:7b npm run evaluate
MODEL=qwen2.5:7b npm run demo
```

In PowerShell, set `$env:MODEL="qwen2.5:7b"` before running the npm commands. Use `Remove-Item Env:MODEL` to restore rules mode. Each model call has a 30-second timeout. Errors route to review.

## Evaluation

| Synthetic case | Expected outcome | Reason |
| --- | --- | --- |
| A1 | Review | Two captured payments |
| B2 | Draft | One payment still pending |
| C3 | Draft | Tracking available |
| Missing ID | Clarify | Skip lookup |
| D4 | Review | No payment record |

The rules baseline matched **5/5** expected statuses with **0 unexpected drafts**. The nine tests also exercise simulated model failures and handoffs. CI regenerates the offline replay and checks it against the published copy.

These results measure control flow only. A plausible but incorrect route can still retrieve the wrong kind of record. The evaluation counts status matches, so it can miss an incorrect explanation. Live model accuracy has not been measured. Real deployment would also need identity checks and a staffed review queue.

---

Built by [George Yahontov](https://github.com/GeorgeYahontov) · [LinkedIn](https://www.linkedin.com/in/george-yahontov-128562198/)
