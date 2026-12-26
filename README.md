# Reviewnary

I built one inbox for Naver, Coupang, and Cafe24. Sellers see **who’s been waiting longest** and what they can do on each channel.

[Walkthrough](#walkthrough) · [Verification](#what-i-verified) · [Code](#run-the-example)

## Walkthrough

**Coupang · Waiting for 13 days**

<a href="inbox.png"><img src="assets/decision.png" width="384" alt="A Coupang shopper says the item looks more yellow than the photo. The seller can act, monitor the issue, or take no action."></a>

[Full inbox](inbox.png) · Synthetic reviews

<details>
<summary>Watch the inbox walkthrough</summary>

[![The seller opens the oldest review and sees three follow-up options](assets/reviewnary.gif)](inbox.png)

</details>

The seller records a decision in Reviewnary. No reply goes to Coupang.

**Cafe24 · Reply to an inquiry**

Reviewnary drafts a reply from product details and store policies. It flags missing information for the seller, who checks the wording and approves the exact text before sending.

## What I verified

**One live Cafe24 inquiry.** I retrieved the published reply and confirmed that it matched the text the seller approved. This single check can’t establish a success rate across stores or channels.

The example below uses a simulated channel. It has no access to stores, customers, or model services.

## Run the example

A seller approves “Dispatch takes two business days.” What if someone changes it to three days before sending?

**The edit cancels approval.** The example sends nothing until the seller approves the new wording.

Run both commands from the repository root with Node.js 20 or later. No installation is required beyond Node.js.

```sh
node example/demo.mjs
node --test
```

**No write** · Both cases return `approval_required`.

- The seller hasn’t approved the draft.
- Someone edited the text after approval.

**One simulated write** · The example reads the reply back and compares it with the approved text.

| Published reply | Result |
| --- | --- |
| Different wording | `mismatch` |
| Read failed | `unknown` |
| Exact match | `verified` |

A failed read leaves the outcome uncertain. Retrying could send the reply twice, so the example stops after one attempt. It tracks one draft in memory.

[Example code](example/reply.mjs) · [Five scenarios](example/demo.mjs) · [Tests](example/reply.test.mjs)

## Architecture

1. **Collect.** Put reviews and inquiries in one queue, oldest first.
2. **Decide.** Show the actions each channel supports and the information behind a draft.
3. **Approve.** Ask the seller to confirm the exact reply before sending it.
4. **Verify.** Retrieve the published reply and compare it with the approved text.

I built the workspace with React and TypeScript. The Spring Boot backend manages approvals and channel operations, with PostgreSQL for storage. The agent workflow uses LangGraph.

I wrote the example for this portfolio. Production integrations and seller data are private.
