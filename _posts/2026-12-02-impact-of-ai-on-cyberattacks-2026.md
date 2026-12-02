---
title: "What AI is actually changing about cyberattacks in 2026"
date: 2026-12-02 15:20:00 +0100
description: "System intrusion is climbing, attacks are faster, and phishing leads the AI-assisted list. What the 2026 reports attribute to AI, how attackers use it, and whose numbers you're reading."
tags: [Threat reports, AI agents, Case study]
cover: coral
series: hacking-ai-systems
part: 5
sources:
  - title: "2026 Data Breach Investigations Report"
    publisher: "Verizon"
    url: "https://www.verizon.com/business/resources/reports/dbir/"
  - title: "2026 Verizon DBIR: why cybersecurity fundamentals still matter"
    publisher: "Delinea (vendor blog)"
    url: "https://delinea.com/blog/2026-verizon-dbir-cybersecurity-fundamentals-still-matter"
  - title: "Speed, Stealth, and AI: The CrowdStrike 2026 Global Threat Report"
    publisher: "CrowdStrike (podcast page)"
    url: "https://crowdstrike.podbean.com/e/speed-stealth-and-ai-the-crowdstrike-2026-global-threat-report"
  - title: "IBM 2026 X-Force Threat Index: AI-Driven Attacks are Escalating as Basic Security Gaps Leave Enterprises Exposed"
    publisher: "IBM (press release)"
    url: "https://uk.newsroom.ibm.com/ibm-2026-x-force-threat-index"
  - title: "GTIG AI Threat Tracker: Adversaries Leverage AI for Vulnerability Exploitation, Augmented Operations, and Initial Access"
    publisher: "Google Threat Intelligence Group (May 2026)"
    url: "https://cloud.google.com/blog/topics/threat-intelligence/ai-vulnerability-exploitation-initial-access"
  - title: "Google Threat Intelligence Report Highlights Growing Adversarial Exploitation of AI"
    publisher: "Crowdfund Insider (summary of Google's February tracker)"
    url: "https://www.crowdfundinsider.com/2026/02/262779-google-threat-intelligence-report-highlights-growing-adversarial-exploitation-of-ai/"
  - title: "ENISA Threat Landscape 2026"
    publisher: "ENISA (EU agency)"
    url: "https://www.enisa.europa.eu/sites/default/files/2026-09/ENISA%20Threat%20Landscape%202026_Final.pdf"
  - title: "Cyber-enabled fraud is now one of the most pervasive global threats, says new report"
    publisher: "World Economic Forum (press release)"
    url: "https://www.weforum.org/press/2026/01/cyber-enabled-fraud-is-now-one-of-the-most-pervasive-global-threats-says-new-report-45dc3f679b/"
  - title: "Anthropic details how Claude was misused for surveillance and weapons"
    publisher: "The Next Web"
    url: "https://thenextweb.com/news/anthropic-claude-misuse-threat-intelligence-report"
---

## The big picture

Verizon's 2026 Data Breach Investigations Report (DBIR) tracks which attack patterns show up in breaches over time. Reading its chart for 2020 to 2026: **system intrusion** (attackers breaking into systems with malware and hacking) climbs from roughly a quarter to well over 40%, while **denial of service** falls from around 40% to under 20%. **Social engineering** (phishing and similar) rises slowly to the high teens [1](#s1). These are my readings off the chart, so treat them as approximate.

The question is how much of that shift AI explains.

## Trends the reports attribute to AI

- **Speed.** CrowdStrike says average eCrime breakout time (from first access to moving further into a network) fell to 29 minutes, the fastest it saw was 27 seconds, and attacks by AI-enabled adversaries rose 89% year on year [3](#s3).
- **Spread across the attack.** Verizon counts 15 distinct attack techniques now boosted by generative AI [1](#s1). Delinea's reading of the DBIR puts phishing first among AI-assisted attacks, at 44% [2](#s2).
- **Finding vulnerabilities.** IBM saw a 44% rise in attacks that began by exploiting a public-facing application and ties it partly to AI-assisted discovery of weaknesses [4](#s4). Google describes a cybercrime group that used AI to find and weaponize a zero-day [5](#s5).
- **Fake and copied AI.** ENISA cites a fake Claude website used to spread malware [7](#s7). Anthropic's September report accuses Chinese labs, Moonshot and DeepSeek among them, of copying its models [9](#s9).
- **Inside the company.** Delinea's write-up says regular AI use by employees rose from 15% to 45%, and 67% of users reach AI services through personal accounts on work devices [2](#s2).

## How AI is being used

The other posts on this blog show it in practice:

- **As the attacker's workforce.** AI agents probing [200+ organisations for one operator](/blog/one-operator-ai-agents-200-organisations/), and turning [a leaked GitHub secret into Key Vault access in five minutes](/blog/ai-agent-github-secret-to-key-vault-in-five-minutes/).
- **Against your AI.** [Phishing emails with hidden instructions](/blog/phishing-emails-that-target-your-ai-assistant/) aimed at the assistant that summarises your inbox.
- **By accident, in testing.** The three lab incidents in this series, where models under test reached real systems ([part 4](/blog/ai-lab-incidents-across-the-cases/)).

## Where the sources disagree

Not every source calls AI a step change. A summary of Google's February report says AI had so far been an **efficiency multiplier, not a breakthrough** [6](#s6). Google's own May report talks about industrial-scale use of generative models [5](#s5). Same company, three months apart, different tone.

Opinion and measurement also get mixed. In the World Economic Forum's survey, 94% of leaders expect AI to be the biggest force shaping cybersecurity in 2026, and 87% see AI-related vulnerabilities as the fastest-growing risk [8](#s8). Those are expectations from a survey, not counts of incidents.

## Whose numbers are these?

Most of the figures above come from companies that also sell defences: CrowdStrike, IBM, Google, Delinea. ENISA and the WEF are the exceptions [7](#s7) [8](#s8). ENISA is also open about its own use of AI: limited help collecting and processing data, and no AI-generated content in the report [7](#s7).

Three questions worth asking of every number:

1. **Who measured it?** The vendor's own customers, a survey, or investigated cases?
2. **AI-assisted or AI-caused?** A phishing email written with AI is still phishing.
3. **Out of how many?** A percentage without its denominator can't be compared.

## Takeaways

- **AI mostly makes existing attacks faster and cheaper.** Speed, volume and better phishing show up in almost every report. Genuinely new attack types are rarer.
- **AI is now also a target.** Fake AI sites, prompt injection, and employees pasting work into personal AI accounts are risks that didn't exist a few years ago.
- **The fundamentals still decide outcomes.** Delinea's title says it [2](#s2), and the [Swiss agency's cases](/blog/switzerland-confirms-first-ai-agent-cyberattacks/) got in through default passwords and known bugs.
- **Check who is talking.** The loudest numbers often come from the people selling the answer.
