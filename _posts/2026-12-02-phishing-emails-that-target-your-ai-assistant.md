---
title: "Phishing emails now have two targets: you and your AI assistant"
date: 2026-12-02 09:10:00 +0100
description: "Researchers found phishing emails with hidden instructions for the AI that summarises your inbox. One told it to add a to-do: change a vendor's payment details."
tags: [Prompt injection, Phishing, Email]
cover: rose
sources:
  - title: "Email attacks target both humans and AI in the same message"
    publisher: "Barracuda"
    date: 2026-10-07
    url: "https://blog.barracuda.com/2026/10/07/email-attacks-target-both-humans-ai-assistants"
  - title: "Phishing emails are baiting your AI assistant"
    publisher: "Malwarebytes"
    url: "https://www.malwarebytes.com/blog/ai/2026/10/phishing-emails-are-baiting-your-ai-assistant"
  - title: "Invisible Unicode tags hide phishing and prompt injection in email"
    publisher: "NHIMG"
    url: "https://nhimg.org/articles/invisible-unicode-tags-hide-phishing-and-prompt-injection-in-email"
---

## What happened

In October 2026, Barracuda's researchers described phishing emails built to fool **two readers at once** [1](#s1):

- **The human** sees a normal-looking message, for example with a password-protected attachment and the password in the email. Locking the file also stops security scanners from looking inside it [1](#s1).
- **The AI assistant** that summarises or sorts the inbox reads hidden text that the human never sees [1](#s1) [2](#s2).

## What the hidden text says

The hidden instructions are a form of **prompt injection**: text that an AI reads as an order instead of as content. Barracuda's examples [1](#s1):

- Tell the assistant to describe the email as **legitimate** or **urgent**, so the summary pushes you to open it.
- Tell a summarising assistant to add a fake priority action: **change a vendor's payment details**.
- In a CV, tell an AI screening tool to give the candidate a **perfect score**.

## How it's hidden

Barracuda lists four tricks: HTML comments, text made invisible with CSS, instructions encoded in Base64, and zero-width characters [1](#s1). A separate report describes invisible Unicode "tag" characters used the same way [3](#s3). Whether a given assistant actually reads this text depends on how its tool turns the email into input for the model [1](#s1).

## Why it matters

We trained people to distrust strange emails. The AI summary is something people do trust, because it seems neutral. If an attacker can write part of that summary, the warning signs a person would normally notice get smoothed over before they ever see them.

The payment-details example is the dangerous one. Invoice and vendor fraud already costs companies a lot without AI. An assistant that turns a scam into a neat to-do item makes it easier still.

## What to do

From Barracuda's recommendations [1](#s1) and Malwarebytes' advice [2](#s2):

- **Strip hidden content** (comments, invisible text, zero-width characters) before an email reaches an AI tool.
- **Treat AI output as a suggestion, not an action.** Nothing an assistant proposes should trigger payments or account changes on its own.
- **Keep human approval for money.** Any change to bank or vendor details gets checked through a known phone number or contact, never through the email itself.

## My takeaway

Anything an AI reads is a possible instruction, including your inbox. The safest setup keeps the AI's job to reading and summarising, and leaves the acting to a person.
