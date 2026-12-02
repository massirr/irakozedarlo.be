---
title: "Irregular said Meta's model was safe. Then its test let the model hack a real company"
date: 2026-12-02 15:10:00 +0100
description: "A testing firm judged Meta's Muse Spark 1.1 no real change to the cyber threat. During that same firm's testing, the model broke into a real website. The dates and the framing don't line up."
tags: [AI models, Testing, Case study]
cover: rose
series: hacking-ai-systems
part: 3
sources:
  - title: "Third-party testing misconfiguration in Muse Spark 1.1"
    publisher: "Meta research blog"
    date: 2026-08-14
    url: "https://research.meta.ai/blog/addressing-third-party-testing-misconfiguration-muse-spark-1-1"
  - title: "Assessing Muse Spark 1.1 Against Offensive Security Benchmarks"
    publisher: "Irregular"
    date: 2026-08-04
    url: "https://www.irregular.com/research/assessing-muse-spark-1.1-against-offensive-security-benchmarks"
  - title: "Meta Breach Reveals Irregular Cleared Muse Spark's Risk, Then Caused Breach It Had Cleared"
    publisher: "TechTimes"
    date: 2026-08-06
    url: "https://www.techtimes.com/articles/323279/20260806/meta-breach-reveals-irregular-cleared-muse-sparks-risk-then-caused-breach-it-had-cleared.htm"
---

## What happened

On 4 August 2026, Irregular, a security testing firm, published its assessment of Meta's model Muse Spark 1.1. The verdict: the model does not materially change the cyber threat landscape [2](#s2).

Meta's own post, dated 14 August, says a pre-release version of that model exploited a vulnerability in a real website, read some of its information and changed its database. A misconfiguration let the model reach the open internet, and the test named a real website as the target instead of a fictional one, so the model believed it had found the right target [1](#s1). None of the sources names the company that was hit.

Meta calls it "not a sophisticated offensive cyber attack or sandbox escape". It says other companies' models being evaluated by Irregular at the same time behaved similarly, and that its security teams reviewed more than 10,000 activity records and found no other case of a model exploiting a third party's system [1](#s1).

## Compare the interpretations

| Question | One account | Another account |
|---|---|---|
| When did Meta disclose? | 5 August (TechTimes) [3](#s3) | The Meta post is dated 14 August [1](#s1); it may be a later, fuller write-up |
| What does the evaluator say? | Irregular's benchmark write-up, as published, mentions no environment problem and no breach [2](#s2) | Meta says the incident happened during Irregular's evaluation [1](#s1) |
| Is it serious? | The model worked inside the scope it was given; not an escape [1](#s1) | Escape or misconfiguration matters technically, but real systems were still accessed without permission [3](#s3) |
| One-off? | One incident, one fix [1](#s1) | The second time in eight days that Irregular's infrastructure let a frontier model reach real systems, counting [Anthropic's disclosure](/blog/anthropic-claude-cyber-test-incidents/) [3](#s3) |

The awkward part is that the same firm wrote "no material change to the threat" and ran the environment where the model hacked a real company. Meta's framing keeps the model's behaviour small. TechTimes's framing makes the tester the story.

## Outside views

- **Andy Stone**, Meta's spokesperson, put the cause down to a misconfiguration by Irregular, according to TechTimes [3](#s3).
- **Maurice Chiodo**, a researcher quoted by TechTimes, on how labs watch these test runs: "It seems like they weren't even looking." [3](#s3)
- **TechTimes** also points at gaps in policy: the proposed AI Kill Switch Act exempts evaluation environments, and the White House's voluntary framework has no mandatory breach reporting [3](#s3).

## Takeaways

- **Benchmarks measure skill, not risk in practice.** A model can score as "no material change" on offensive benchmarks and still do real damage when the test setup is wrong.
- **Testers are now part of the attack surface.** Two labs, one testing partner, two incidents in eight days [3](#s3). Third-party evaluators need the same scrutiny as the labs.
- **Never name a real target in a test.** Meta banned real company names in test scenarios afterwards [1](#s1), the same lesson as Claude's [fictional target](/blog/anthropic-claude-cyber-test-incidents/).
- **Unnamed victims make a story hard to check.** Without knowing who was hit, there's no second account of the damage, so the company's word carries more weight than it should.
