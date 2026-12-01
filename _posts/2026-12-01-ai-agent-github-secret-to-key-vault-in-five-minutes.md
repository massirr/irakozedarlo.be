---
title: "From a leaked GitHub secret to Azure Key Vault in five minutes"
date: 2026-12-01 07:20:00 +0100
description: "Microsoft describes AI agents, built on the ARTEX framework, that scan public GitHub for leaked secrets and use them to sign in to Azure. Deleting the commit does not save you."
tags: [AI agents, Azure, Secrets]
cover: apricot
sources:
  - title: "What defenders need to know about ARTEX, the agentic AI framework threat actors abuse"
    publisher: "Microsoft Security Blog"
    date: 2026-11-25
    url: "https://www.microsoft.com/en-us/security/blog/2026/11/25/what-defenders-need-to-know-artex-agentic-ai-framework-threat-actors-abuse/"
  - title: "How an AI Agent Went From GitHub to Key Vault in Five Minutes"
    publisher: "Truffle Security"
    url: "https://trufflesecurity.com/blog/how-an-ai-agent-went-from-github-to-key-vault-in-five-minutes"
  - title: "AI agents now hunt leaked GitHub secrets faster than teams can revoke them"
    publisher: "Help Net Security"
    date: 2026-12-01
    url: "https://www.helpnetsecurity.com/2026/12/01/gitguardian-automated-credential-rotation/"
---

## What happened

Microsoft Threat Intelligence has published a write-up on ARTEX, an open-source AI penetration-testing framework that attackers are now using [1](#s1). In one case it describes, an ARTEX-driven agent:

1. searched public GitHub and found a leaked **application client secret**,
2. used it to sign in to **Microsoft Entra ID** as a service principal (an app identity, not a person),
3. and was reading **Azure Key Vault** about five minutes later [1](#s1) [2](#s2).

Reports say Microsoft saw successful service-principal sign-ins for dozens of applications across multiple tenants [2](#s2). The coverage disagrees on when the activity started, so I'm leaving the timeline out.

## Why five minutes matters

Leaked secrets on GitHub are not new. What changed is the speed. A human attacker has to find the secret, work out what it unlocks and then try it. An agent does all three in one loop, without a coffee break. Help Net Security's summary is blunt: agents now find leaked secrets faster than teams can revoke them [3](#s3).

## The mistake people still make

When a secret ends up in a commit, the reflex is to delete the file or rewrite history. That does not invalidate the secret. It is still valid, and copies of the old commit may already exist [3](#s3).

## What to do

From Microsoft's guidance and the coverage around it [1](#s1) [3](#s3):

- **Rotate first.** A leaked secret is a burned secret. Revoke it and issue a new one, then clean up the repo.
- **Go secretless where you can.** Managed identities and workload identity federation (OIDC) replace long-lived client secrets with short-lived tokens. GitHub Actions can sign in to Azure this way with no stored secret at all.
- **Watch your app identities.** Conditional Access for workload identities and Entra ID Protection can flag leaked credentials and odd sign-ins for service principals.
- **Scan before you push.** Turn on secret scanning and push protection so the secret never reaches a public repo.

## My takeaway

This one hits close to home for me: I work with Azure and Databricks, and I'm studying GitHub Actions. Federated credentials (OIDC) between GitHub Actions and Azure were already best practice. This is a good reason to stop treating them as a nice-to-have.
