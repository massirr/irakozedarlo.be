---
title: "What AI is actually changing about cyberattacks in 2026"
date: 2026-12-06 13:00:00 +0100
description: "Verizon's 2026 DBIR chart shows system intrusion rising from 2020 to 2026, but the report credits ransomware, not AI. What each 2026 report says AI changes, where they disagree, and whose numbers you are reading."
tags: [Threat reports, AI agents, Case study]
cover: coral
series: hacking-ai-systems-v2
part: 5
sources:
  - title: "2026 Data Breach Investigations Report"
    publisher: "Verizon"
    date: 2026-05-19
    url: "https://www.verizon.com/business/resources/reports/dbir/"
  - title: "Vulnerability Exploitation Top Breach Entry Point, 2026 Industry-Wide DBIR Finds"
    publisher: "Verizon (press release via GlobeNewswire)"
    date: 2026-05-19
    url: "https://www.globenewswire.com/news-release/2026/05/19/3297614/0/en/vulnerability-exploitation-top-breach-entry-point-2026-industry-wide-dbir-finds.html"
  - title: "2021 Data Breach Investigations Report"
    publisher: "Verizon"
    url: "https://www.verizon.com/business/resources/reports/2021/2021-data-breach-investigations-report.pdf"
  - title: "Detecting and countering misuse of AI: September 2026"
    publisher: "Anthropic"
    date: 2026-09-10
    url: "https://www.anthropic.com/threat-intelligence-report-september-2026"
  - title: "GTIG AI Threat Tracker: Distillation, Experimentation, and (Continued) Integration of AI for Adversarial Use"
    publisher: "Google Threat Intelligence Group (Google Cloud Blog)"
    date: 2026-02-12
    url: "https://cloud.google.com/blog/topics/threat-intelligence/distillation-experimentation-integration-ai-adversarial-use"
  - title: "GTIG AI Threat Tracker: Adversaries Leverage AI for Vulnerability Exploitation, Augmented Operations, and Initial Access"
    publisher: "Google Threat Intelligence Group (Google Cloud Blog)"
    date: 2026-05-11
    url: "https://cloud.google.com/blog/topics/threat-intelligence/ai-vulnerability-exploitation-initial-access"
  - title: "2026 CrowdStrike Global Threat Report: AI Accelerates Adversaries and Reshapes the Attack Surface"
    publisher: "CrowdStrike (press release)"
    date: 2026-02-24
    url: "https://www.crowdstrike.com/en-us/press-releases/2026-crowdstrike-global-threat-report/"
  - title: "IBM 2026 X-Force Threat Index: AI-Driven Attacks are Escalating as Basic Security Gaps Leave Enterprises Exposed"
    publisher: "IBM (press release)"
    date: 2026-02-25
    url: "https://uk.newsroom.ibm.com/ibm-2026-x-force-threat-index"
  - title: "ENISA Threat Landscape 2026"
    publisher: "ENISA"
    date: 2026-09-22
    url: "https://www.enisa.europa.eu/publications/enisa-threat-landscape-2026"
  - title: "Cyber-Enabled Fraud Is Now One of the Most Pervasive Global Threats, Says New Report"
    publisher: "World Economic Forum (press release)"
    date: 2026-01-12
    url: "https://www.weforum.org/press/2026/01/cyber-enabled-fraud-is-now-one-of-the-most-pervasive-global-threats-says-new-report-45dc3f679b/"
  - title: "Verizon DBIR 2026: Vulnerability Exploitation Overtakes Credential Theft as Top Breach Vector"
    publisher: "SecurityWeek"
    date: 2026-05-19
    url: "https://www.securityweek.com/verizon-dbir-2026-vulnerability-exploitation-overtakes-credential-theft-as-top-breach-vector/"
  - title: "Verizon DBIR 2026: Attackers Moving Faster than Remediation Efforts"
    publisher: "SecureWorld"
    date: 2026-05-21
    url: "https://www.secureworld.io/industry-news/verizon-dbir-attackers-moving-faster-than-remediation"
  - title: "2026 Verizon DBIR: Why cybersecurity fundamentals still matter"
    publisher: "Delinea (vendor blog)"
    date: 2026-06-16
    url: "https://delinea.com/blog/2026-verizon-dbir-cybersecurity-fundamentals-still-matter"
---

## What happened

Verizon's 2026 Data Breach Investigations Report (DBIR) covers "more than 31,000 actual real-world security incidents, of which more than 22,000 were confirmed data breaches involving organizations in 145 countries" [1](#s1). The incidents took place between Nov 1, 2024 and Oct 31, 2025 [1](#s1). Two charts, "Patterns over time" in breaches (Figure 40) and in incidents (Figure 41), run from 2020 to 2026 [1](#s1).

**What the chart shows.** The end points below are worked out from the report's own counts. The earlier points are read off the chart by eye, so treat them as approximate.

- **System intrusion** (attackers breaking into systems, often with malware): 14,309 of 31,860 incidents in 2026, about 45%. By eye it starts near 26% in 2020 [1](#s1).
- **Denial of service** (flooding a service so it stops working): 5,514 incidents, about 17%. By eye it starts near 41% in 2020 [1](#s1).
- **Social engineering**: 5,302 incidents, about 17%. By eye it starts near 11% [1](#s1).
- **Breaches are different.** Denial of service accounts for 3 confirmed breaches. System intrusion accounts for 13,758 of 22,624, about 61%. The report's text says 60%, its cover says 61% [1](#s1).
- **Not a steady climb.** By eye, the 2024 edition shows system intrusion dipping to about 29% and denial of service peaking near 47% [1](#s1).

**Two cautions about the chart.**

1. The labels 2020 to 2026 are report editions, not calendar years. Each covers Nov 1 of one year to Oct 31 of the next [1](#s1).
2. Verizon's 2021 edition retired four old patterns and introduced Social Engineering and System Intrusion [3](#s3). So the 2020 point is older data sorted into patterns that did not exist yet.

**What the report says about AI.** It does not credit AI for this trend: "Ransomware continues to be the driving force behind the growth of System Intrusion" [1](#s1). On AI itself it says "The median threat actor researched or used AI assistance in 15 different documented techniques, with some Actors leveraging as many as 40 or 50". That data comes from Anthropic and covers 793 threat actors between Mar 2025 and Feb 2026 [1](#s1). Its verdict: "AI’s primary impact is currently operational: automating and scaling techniques defenders already know how to detect, not yet unlocking these novel or rare attack surfaces". It adds that "this assessment might be obsolete by the time this report is finally published" [1](#s1). Verizon's press release notes the report "uses 2025 data—predating the latest frontier model advancements" [2](#s2).

## Compare the interpretations

| Question | One account | Another account |
|---|---|---|
| Is AI behind the system intrusion rise? | The DBIR names ransomware as "the driving force" [1](#s1). | Verizon's press release says AI is "leveraged by threat actors to accelerate the time to exploit known vulnerabilities" [2](#s2). It describes speed, not the chart's trend. |
| What does "15" count? | The Verizon landing page says 15 "different attack techniques are now being bolstered by generative AI" [1](#s1). | The report says 15 is the median per actor, in Anthropic's data on 793 actors [1](#s1). |
| Does phishing lead AI-assisted attacks? | Delinea writes "Phishing leads AI-assisted attacks at 44%" [13](#s13). | The DBIR gives 44% of "AI-assisted initial access vectors" in Anthropic's data (n=837). It adds that phishing's share in its own incident data "has barely moved" [1](#s1). |
| Step change or refinement? | Google (February): no "breakthrough capabilities that fundamentally alter the threat landscape" [5](#s5). The DBIR: "Refinement, not revolution" [1](#s1). | Google (May): "industrial-scale application of generative models within adversarial workflows" [6](#s6). Anthropic: "Sophisticated attacks no longer require sophisticated attackers" [4](#s4). |
| How fast do attacks move now? | CrowdStrike: average eCrime breakout time "fell to just 29 minutes in 2025", fastest 27 seconds [7](#s7). | Verizon's press release says the window for defense shrank "from months to mere hours" [2](#s2). A SailPoint executive says "close to an hour ... could be minutes" [12](#s12). These measure different things. |
| How big is denial of service? | The DBIR has it at about 17% of incidents, as above [1](#s1). | ENISA counts low-impact DDoS at 51.3% of recorded incidents, for the EU in 2025 [9](#s9). The datasets differ, so neither contradicts the other. |

The data windows differ too. The DBIR covers 2025. Anthropic's report covers activity it disrupted between December 2025 and August 2026 [4](#s4).

## Outside views

- **Diana Kelley, CISO at Noma Security:** "AI is not magically creating a new cyber universe. It is industrializing the one we already struggle to defend." [12](#s12)
- **Mika Aalto, Co-Founder and CEO at Hoxhunt:** "The DBIR's message this year is refinement, not revolution." [12](#s12)
- **Mark Hughes, IBM:** "Attackers aren’t reinventing playbooks, they’re speeding them up with AI". IBM X-Force saw a 44% increase in attacks that began with exploiting public-facing applications, "largely driven by missing authentication controls and AI-enabled vulnerability discovery" [8](#s8).
- **Chris Wysopal, Veracode:** "exploitation is now the leading breach vector, and organizations are still simply not fixing flaws fast enough" [11](#s11). The DBIR puts vulnerability exploitation at 31% of initial access, up from 20% [1](#s1).
- **Google's zero-day case is hedged.** Google says it saw a threat actor use an exploit "that we believe was developed with AI", and that its "proactive counter discovery may have prevented its use". The flaw was a 2FA bypass that "requires valid user credentials in the first place" [6](#s6).
- **Delinea:** "For those expecting a new class of problems or breaches, bad news: There is none to report." [13](#s13)
- **Survey data is opinion, not counts.** The World Economic Forum says "AI-related vulnerabilities rose faster than any other category in 2025, with 87% of respondents reporting an increase". The survey covered 804 business leaders in 92 countries [10](#s10).

## Whose numbers are these?

Most figures come from companies that sell security: Verizon, CrowdStrike, IBM, Google, Anthropic and Delinea. ENISA and the WEF are not vendors, but the WEF's figures are survey answers. The DBIR's AI data comes from one vendor, Anthropic, and less than 1% of its 793 actors were rated High or Critical [1](#s1). ENISA says AI was used "in a limited capacity" to help collect and process its data, with "No AI-generated content" in the report [9](#s9).

Verizon's usage terms forbid modifying its content, and say paraphrasing requires review [1](#s1). This post therefore describes the chart in words and links to it rather than redrawing it.

## Takeaways

<!-- OWNER REVIEW: this section is the interpretive part of the post. Every point below rests on a cited source, but the framing is the owner's to confirm or rewrite. -->

- **The chart and the AI story are separate.** The DBIR's chart shows system intrusion rising, and the report credits ransomware, not AI [1](#s1).
- **The sources disagree on how new this is.** The DBIR and IBM describe AI as speeding up known techniques [1](#s1) [8](#s8). Google's May report and Anthropic describe a larger shift [6](#s6) [4](#s4).
- **Check what is being counted.** "15 techniques", "44%" and "29 minutes" each measure something narrower than their headlines suggest [1](#s1) [7](#s7).
- **Fundamentals still decide outcomes.** Exploited vulnerabilities, not AI-specific techniques, lead the DBIR's entry points [1](#s1) [11](#s11).
