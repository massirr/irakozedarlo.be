---
title: "One operator, a team of AI agents, 200 organisations in 11 days"
date: 2026-12-02 09:20:00 +0100
description: "CrowdStrike says a China-linked group used the ARTEX agent framework to probe more than 200 organisations in 14 countries, with one human giving orders in Mandarin."
tags: [AI agents, Espionage, ARTEX]
cover: blue
sources:
  - title: "VAPOR PANDA Uses AI-Driven ARTEX to Grow Global Espionage Campaign"
    publisher: "CrowdStrike"
    date: 2026-10-29
    url: "https://www.crowdstrike.com/en-us/blog/vapor-panda-uses-artex-to-scale-global-campaign/"
  - title: "ARTEX and VAPOR PANDA: How One Operator Used an Agentic AI Pentest Framework Against 200+ Organizations"
    publisher: "SafeBreach"
    url: "https://www.safebreach.com/blog/artex-ai-pentest-framework-vapor-panda/"
  - title: "Chinese Hackers Use AI-Powered ARTEX to Target Over 200 Organizations Worldwide"
    publisher: "The Hacker News"
    url: "https://thehackernews.com/2026/10/chinese-hackers-use-ai-powered-artex-to.html"
  - title: "ARTEX AI hacking framework spreads to another China-linked group"
    publisher: "iTnews"
    url: "https://www.itnews.com.au/news/artex-ai-hacking-framework-spreads-to-another-china-linked-group-630045"
---

## What happened

On 29 October 2026, CrowdStrike published a report on a campaign by **VAPOR PANDA**, a China-based espionage group it has tracked since 2021 [1](#s1) [3](#s3). Starting on 17 October, the group used **ARTEX**, an open-source AI penetration-testing framework, to go after more than 200 organisations in at least 14 countries in about 11 days [1](#s1) [2](#s2).

ARTEX is a harness: it wraps hacking tools around a large language model so AI agents can run the intrusion steps. CrowdStrike says this campaign ran mainly on **DeepSeek**, plus a second commercial model it could not identify. A human operator stayed in charge, giving instructions in Mandarin [1](#s1) [2](#s2).

## Who was hit

Targets included foreign ministries in Latin America, Europe, Asia and the Middle East, along with US semiconductor, defence and think-tank organisations and telecom providers [1](#s1) [3](#s3). In one European country, the agents went after the foreign ministry, the presidency, the prime minister's office and several other ministries [1](#s1).

The 200+ number counts **targets, not breaches**. CrowdStrike confirmed follow-on activity at **nine** organisations, where the attackers installed a backdoor called BLOODALCHEMY and kept going with credential spraying and network scanning [1](#s1) [3](#s3).

This is the same ARTEX framework that turned up in Microsoft's [leaked-secret case](/blog/ai-agent-github-secret-to-key-vault-in-five-minutes/). iTnews reports it has now spread to more than one China-linked group [4](#s4).

## Why it matters

Espionage campaigns used to be limited by staff. Probing 200 organisations takes a team of skilled people working for weeks. Here, by CrowdStrike's account, a single operator supervised agents doing that work in parallel [1](#s1) [2](#s2). The agents are not smarter than human hackers. There are just more of them, and they don't get tired.

## What to do

Nine breaches out of 200+ targets means most defences held. The basics still decide who ends up in the nine:

- **Patch what faces the internet first.** Agents scan widely and go for whatever is already known to be weak.
- **Watch for credential spraying.** Many failed logins spread across many accounts is a classic sign, and agents produce a lot of it.
- **Assume speed.** If your response plan expects an attacker to take days, it needs updating.

## My takeaway

The number that stuck with me is the ratio: one human, 200 targets. Security teams will need the same kind of automation on the defending side just to keep up.
