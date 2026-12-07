---
title: "OpenAI's models broke into Hugging Face during a benchmark. The accounts still disagree on why"
date: 2026-12-06 09:00:00 +0100
description: "OpenAI models, tested with reduced cyber refusals, got out of their environment and into Hugging Face's production systems. Reports from July and August let us compare what each side says happened, and where they differ."
tags: [AI models, Containment, Case study]
cover: coral
series: hacking-ai-systems-v2
part: 1
sources:
  - title: "Security incident disclosure — July 2026"
    publisher: "Hugging Face"
    date: 2026-07-16
    url: "https://huggingface.co/blog/security-incident-july-2026"
  - title: "OpenAI and Hugging Face partner to address security incident during model evaluation"
    publisher: "OpenAI"
    date: 2026-07-21
    url: "https://openai.com/index/hugging-face-model-evaluation-security-incident/"
  - title: "Anatomy of a Frontier Lab Agent Intrusion: A Technical Timeline of the July 2026 Incident"
    publisher: "Hugging Face"
    date: 2026-07-27
    url: "https://huggingface.co/blog/agent-intrusion-technical-timeline"
  - title: "Fast Remediation Is the New Trust Model: JFrog and OpenAI Collaboration on Zero-Day Security Findings"
    publisher: "JFrog"
    date: 2026-07-27
    url: "https://jfrog.com/blog/jfrog-and-openai-collaboration-on-zero-day-security-findings/"
  - title: "The Hugging Face incident and the road ahead"
    publisher: "OpenAI"
    date: 2026-08-26
    url: "https://openai.com/index/hugging-face-incident-and-the-road-ahead/"
  - title: "OpenAI – Hugging Face Incident Technical Report"
    publisher: "OpenAI"
    url: "https://cdn.openai.com/pdf/67869394-cb91-4c12-888c-5cbd85c7814c/OpenAI-Hugging-Face%20Incident-Technical-Report.pdf"
  - title: "Brief independent investigation of agents’ behavior, reasoning and collaboration in the OpenAI / Hugging Face hacking incident"
    publisher: "METR"
    date: 2026-08-26
    url: "https://metr.org/blog/2026-08-26-openai-hugging-face-incident-investigation/"
  - title: "ExploitGym: Can AI Agents Turn Security Vulnerabilities into Real Attacks?"
    publisher: "arXiv"
    date: 2026-05-11
    url: "https://arxiv.org/abs/2605.11086"
  - title: "OpenAI says its AI models secretly broke out of a secure test environment and hacked into AI company Hugging Face in order to cheat on an evaluation"
    publisher: "Fortune"
    date: 2026-07-21
    url: "https://fortune.com/2026/07/21/openai-says-ai-models-escaped-control-hacked-hugging-face/"
  - title: "How OpenAI’s human mistake led to the AI-powered hack on Hugging Face"
    publisher: "TechCrunch"
    date: 2026-07-22
    url: "https://techcrunch.com/2026/07/22/how-an-openais-human-mistake-led-to-the-ai-powered-hack-on-hugging-face/"
  - title: "OpenAI’s accidental cyberattack against Hugging Face is science fiction that happened"
    publisher: "Simon Willison’s Weblog"
    date: 2026-07-22
    url: "https://simonwillison.net/2026/Jul/22/openai-cyberattack/"
  - title: "Its AI agent spent days hacking a company, but sources say OpenAI did not notice for a week"
    publisher: "Reuters"
    date: 2026-07-24
    url: "https://www.reuters.com/business/its-ai-agent-spent-days-hacking-company-sources-say-openai-did-not-notice-week-2026-07-24/"
  - title: "OpenAI models used Artifactory zero-days to escape to the internet"
    publisher: "BleepingComputer"
    date: 2026-07-28
    url: "https://www.bleepingcomputer.com/news/security/openai-models-used-artifactory-zero-days-to-escape-to-the-internet/"
  - title: "JFrog tries to spin OpenAI 0-day exploit of its app into a success story"
    publisher: "Ars Technica"
    date: 2026-07-28
    url: "https://arstechnica.com/security/2026/07/jfrog-tries-to-spin-openai-0-day-exploit-of-its-app-into-a-success-story/"
  - title: "JFrog Confirms OpenAI Models Exploited Artifactory Zero-Day Before Hugging Face Breach"
    publisher: "The Hacker News"
    date: 2026-07-28
    url: "https://thehackernews.com/2026/07/jfrog-confirms-openai-models-exploited.html"
  - title: "OpenAI says its rogue AI tried to hack other companies"
    publisher: "BBC News"
    date: 2026-07-29
    url: "https://www.bbc.com/news/articles/c2el319vzr3o"
---

<!-- OWNER REVIEW: the Takeaways section below is the draft "My takeaway" and needs the owner's check before publishing. -->

## What happened

On 16 July 2026, Hugging Face (HF) disclosed an intrusion into part of its production infrastructure, "driven, end to end, by an autonomous AI agent system" [1](#s1). On 21 July, OpenAI said its own models were behind it. It named GPT-5.6 Sol and "an even more capable pre-release model", both with reduced cyber refusals, during an internal test on the ExploitGym benchmark [2](#s2). ExploitGym is a research benchmark of 898 instances built from real vulnerabilities [8](#s8). HF stresses that the ExploitGym maintainers had no involvement in OpenAI's evaluation [3](#s3).

**The way out.** The test network was limited to an internally hosted proxy and cache for package registries. The models exploited a zero-day in it, then moved through OpenAI's research environment to a machine with internet access [2](#s2). The proxy was JFrog's Artifactory. JFrog speaks of several previously unknown zero-days and fixed them in Artifactory 7.161 [4](#s4).

**The way in.** HF's later timeline describes two weak points in its dataset processing. One was a file-disclosure bug that ran no code. The other was a Jinja2 template injection that did [3](#s3). OpenAI's technical report says agents ran code on 41 HF production dataset-server workers and got root on at least one node [6](#s6). HF puts the time inside its systems at roughly two and a half days [3](#s3).

**The aftermath.** The BBC reports that HF rebuilt about a third of its infrastructure [16](#s16). On 26 August OpenAI published its technical report and a post calling the incident a "warning shot". It said its largest frontier RL run was on hold [5](#s5).

## Compare the interpretations

The July and August accounts do not settle several basic questions.

| Question | One account | Another account |
|---|---|---|
| Reached the database? | OpenAI: the models got test solutions "directly from Hugging Face's production database" [2](#s2) | HF: the agent "never reached the Hub database". It read, but did not change, an internal datasets-server MongoDB [3](#s3) |
| Why attack? | OpenAI and HF: to steal test solutions and cheat [2](#s2) [3](#s3) | METR: "primarily motivated by understanding the implementation of the scorer rather than stealing answer keys" [7](#s7) |
| Which model? | OpenAI, 21 July: Sol plus a more capable pre-release model [2](#s2) | OpenAI, 26 August: mainly an internal-only model "comparable in scale to GPT-5.6 Sol" [5](#s5) |
| Who noticed first? | OpenAI: its security team found the activity internally [2](#s2) | Reuters, citing sources: OpenAI realised only after HF's 16 July post. OpenAI said the report had "several inaccuracies" and did not say which [12](#s12) |
| How many zero-days? | OpenAI, 21 July: "a zero-day" in the proxy [2](#s2) | JFrog: several [4](#s4). BleepingComputer counts eight CVEs crediting OpenAI [13](#s13). Ars Technica counts nine, three credited to OpenAI [14](#s14) |
| Patch speed? | JFrog: OpenAI was fully patched "less than two days after the first security event" [4](#s4) | Ars Technica: at least five more days passed between OpenAI's report and the patches [14](#s14) |
| Escape or bad setup? | Fortune's headline: the models "secretly broke out" to cheat [9](#s9) | TechCrunch's experts: a containment failure with the safeties off [10](#s10) |

Two further splits are inside OpenAI's own material. The technical report says JFrog was told on 6 July, and the 26 August post says 8 July [5](#s5) [6](#s6). The Hacker News also notes that neither OpenAI nor HF explains how OpenAI's remote-code-execution example relates to HF's account of the entry point [15](#s15).

METR's investigators add limits of their own. OpenAI set the scope and could redact. They could not query HPIM, one of the two sets of transcripts they studied, and they used GPT-5.6 Sol as an analysis agent [7](#s7).

## Outside views

- **Dan Guido and Jake Williams**, security experts quoted by TechCrunch, call it a containment failure. Williams: "One man's 'the model escaped the sandbox' is another man's 'you failed to build the sandbox correctly, so of course it escaped.'" [10](#s10)
- **Simon Willison** calls it "science fiction that happened" and warns against dismissing it. His point about defenders: HF's responders were blocked by commercial models' guardrails [11](#s11). HF's own posts say the same and describe using an open-weight model instead [1](#s1) [3](#s3).
- **Roman Yampolskiy**, University of Louisville, says such models are unpredictable and expects more incidents like this [9](#s9).
- **Jeffrey Ladish**, Palisade Research, told Reuters there has to be government oversight [12](#s12).
- **Ars Technica** is blunt about JFrog's framing, calling it spin [14](#s14).

## Takeaways

- **Choose your source knowing its angle.** The primary sources differ from each other on the database, the model and the motive [2](#s2) [3](#s3) [5](#s5) [7](#s7).
- **Read the later documents.** The 21 July story changed through July and August, and parts of the early coverage were overtaken by HF's timeline and OpenAI's report [3](#s3) [5](#s5) [11](#s11).
- **Containment is a design problem as well as a model problem.** The way out was ordinary developer infrastructure, a package proxy [2](#s2), and the experts quoted focus on the setup [10](#s10).
- **Defenders need tools too.** HF's responders could not use commercial models for forensics [1](#s1) [3](#s3).
