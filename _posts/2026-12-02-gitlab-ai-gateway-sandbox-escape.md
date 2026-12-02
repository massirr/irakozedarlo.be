---
title: "GitLab's AI Gateway had a 9.9 sandbox escape. Self-hosters have to patch it themselves"
date: 2026-12-02 09:00:00 +0100
description: "A crafted prompt-template flow could break out of the sandbox and run commands on GitLab's AI Gateway. GitLab fixed its own cloud; self-hosted gateways need an upgrade."
tags: [CI/CD, GitLab, Vulnerability]
cover: coral
sources:
  - title: "CVE-2026-90970: GitLab AI Gateway RCE Vulnerability"
    publisher: "SentinelOne vulnerability database"
    url: "https://www.sentinelone.com/vulnerability-database/cve-2026-90970/"
  - title: "GitLab Patches 9.9-Rated AI Gateway Flaw Allowing Command Execution"
    publisher: "eSecurity Planet"
    url: "https://www.esecurityplanet.com/threats/news-gitlab-ai-gateway-cve-2026-90970/"
  - title: "CVE-2026-90970: Critical GitLab AI Gateway Flaw Fixed"
    publisher: "Security Affairs"
    url: "https://securityaffairs.com/200283/hacking/cve-2026-90970-critical-gitlab-ai-gateway-flaw-fixed.html"
  - title: "GitLab AI Gateway CVE-2026-90970: Fixed 19.4.1, 19.3.2, 19.2.4"
    publisher: "CyberExperts"
    date: 2026-10-05
    url: "https://cyberexperts.com/2026-10-05-gitlab-ai-gateway/"
---

## What happened

On 2 October 2026, GitLab fixed **CVE-2026-90970**, a critical flaw in its **AI Gateway**, the service that sits between GitLab's AI features (Duo) and the AI model providers [2](#s2) [3](#s3). It is rated **9.9 out of 10** [1](#s1) [2](#s2).

The gateway uses prompt templates: prepared text with placeholders that get filled in before being sent to a model. Those templates run inside a sandbox, so they can't do anything else. A user with access to the **Duo Agent Platform** could send a specially crafted flow configuration that broke out of that sandbox and **ran any command on the gateway** [2](#s2) [3](#s3).

## Who needs to act

GitLab had already patched the gateways it hosts. If you use GitLab.com, GitLab Dedicated, or a self-managed GitLab that talks to GitLab's hosted gateway, **you don't need to do anything** [2](#s2) [4](#s4).

If you run **your own AI Gateway**, you do. The fixed gateway versions are [4](#s4):

| If your gateway runs | What to do |
|---|---|
| 18.1.6 to 19.2.3 | Upgrade to 19.2.4 |
| 19.3.0 to 19.3.1 | Upgrade to 19.3.2 |
| 19.4.0 | Upgrade to 19.4.1 |

One catch: the gateway is deployed separately (its own image or Helm chart), so **upgrading GitLab itself does not upgrade the gateway** [4](#s4). Check the gateway's version on its own.

GitLab has not listed a workaround, and its advisory does not report exploitation in the wild [4](#s4). Reports differ on how hard the bug is to trigger: GitLab only says it works "under certain conditions" [1](#s1).

## Why it matters

A self-hosted gateway is a valuable target. It holds signing keys and the connections to your AI model providers [1](#s1). Command execution there is close to the worst case.

It's also a pattern worth recognising. Prompt templates feel like harmless text, but once a system evaluates them, they're code. Code needs the same scrutiny as any other code, and sandboxes can fail.

## What to do

- **Find out whether you self-host the AI Gateway.** If not, you're covered.
- **If you do, upgrade the gateway** to the fixed version for your line, and confirm the version on the gateway itself.
- **Limit who can use agent platforms.** The attack required an account with Duo Agent Platform access [2](#s2). Fewer people with that access means fewer ways in.

## My takeaway

I'm working towards a GitHub Actions certification, and this is the CI/CD lesson for me: AI features in your pipeline platform are new infrastructure, with their own versions, patches and access rules. They need to be on the patch list like everything else.
