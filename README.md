# Reviewnary

I built Reviewnary to help online sellers answer two questions across Naver, Coupang, and Cafe24. **Who has been waiting the longest? What can I do for them on this channel?**

[Walkthrough](#walkthrough) · [Architecture](#architecture) · [What I verified](#what-i-verified) · [Run the example](#run-the-example)

## Walkthrough

A shopper says the item looks more yellow than the product photo. The seller opens the oldest review and decides whether to act, monitor the issue, or close it. On Coupang, this decision stays in the workspace.

[![Demo showing a color complaint in the review queue and the seller’s follow-up options](assets/reviewnary.gif)](inbox.png)

[Open the full inbox screenshot](inbox.png) · The walkthrough uses synthetic reviews.

A Cafe24 inquiry takes a different path. Reviewnary drafts an answer from product information and store policies. When information is missing, it flags the gap for the seller. The seller reviews the wording before anything goes out.

## Architecture

| Stage | Responsibility |
| --- | --- |
| Collect | Bring channel-specific reviews and inquiries into one queue, ordered by waiting time. |
| Decide | Show the actions available for that channel and the context behind a draft. |
| Approve | Let the seller decide whether to send the exact text on a supported channel. |
| Verify | Retrieve the published reply and compare it with the approved text. |

I built the workspace with React and TypeScript. The Spring Boot backend manages approvals and channel operations, with PostgreSQL for storage. The agent workflow uses LangGraph.

## What I verified

- **Live Cafe24 inquiry** — For one real inquiry I verified that the published reply matched the text the seller approved. This was one end-to-end check. It does not establish a success rate across stores or channels.
- **Coupang review** — The demo shows a seller recording a decision. No reply is sent to Coupang.
- **Local example** — The code below simulates a single reply using a fake channel. It has no access to stores, customers, or model services.

## Run the example

A seller approves “Dispatch takes two business days.” What should happen if the draft changes, or if the storefront displays a different answer?

Use Node.js 20 or newer. From this repository’s root, run the following commands. There is nothing to install.

```sh
node example/demo.mjs
node --test example/reply.test.mjs
```

| Scenario | Result | Simulated writes |
| --- | --- | ---: |
| No approval | `approval_required` | 0 |
| Edited after approval | `approval_required` | 0 |
| Published text differs | `mismatch` | 1 |
| Published text cannot be retrieved | `unknown` | 1 |
| Published text matches | `verified` | 1 |

If a read fails after a write, retrying could send the same message twice. This example stops and leaves the outcome unresolved. It tracks attempts in memory for one draft only.

[Example code](example/reply.mjs) · [Five scenarios](example/demo.mjs) · [Tests](example/reply.test.mjs)

The example was written for this portfolio. Production integrations and seller data are private.
