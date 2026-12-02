---
title: "AI coding agents keep installing MCP servers that will never be patched"
date: 2026-12-01 07:10:00 +0100
description: "Researchers found coding agents setting up archived MCP reference servers from memory. One of them can be turned into remote code execution with a prompt injection, and no fix is coming."
tags: [MCP, Prompt injection, Supply chain]
cover: rose
sources:
  - title: "AI coding agents are installing MCP servers that will never be patched"
    publisher: "Help Net Security"
    date: 2026-11-03
    url: "https://www.helpnetsecurity.com/2026/11/03/mcphantom-deprecated-mcp-servers/"
  - title: "Your coding agent may have installed an archived MCP server. Find it in 60 lines"
    publisher: "DEV Community"
    url: "https://dev.to/redliolabs/your-coding-agent-may-have-installed-an-archived-mcp-server-find-it-in-60-lines-1k37"
  - title: "Puppeteer (Archived)"
    publisher: "Docker Hub MCP catalog"
    url: "https://hub.docker.com/mcp/server/puppeteer"
---

## First, what is MCP?

The Model Context Protocol (MCP) is how AI assistants plug into tools: a browser, a database, your file system. Each tool runs as a small "MCP server" that the assistant talks to. When Anthropic launched MCP in 2024, it published 20 reference servers as examples [1](#s1).

## What happened

On 2 November 2026, Glow Labs published a report called **MCPhantom** [1](#s1). They went through real sessions in AI coding tools (Claude Code, Cursor, Codex CLI and others) and found agents setting up MCP servers that have been **archived**: no longer maintained, code frozen read-only.

Why? The agent writes the config from memory. Its training data is full of tutorials that use those old reference servers, so that's what it reaches for [1](#s1) [2](#s2). By Glow's count, 13 of the 20 reference servers are archived, but their npm packages still install with a single `npx` command and only a deprecation warning [1](#s1). Glow puts their downloads at roughly 17 million since July 2025 [1](#s1).

## The dangerous one

Glow reported four high-severity vulnerabilities in these archived servers [1](#s1). The worst is in the **Puppeteer** server, which lets an agent drive a web browser. A prompt injection (instructions hidden in a web page the agent reads) can make it start any process on the machine instead of a browser. In other words: remote code execution [1](#s1) [2](#s2).

The reports were closed as out of scope. The server was archived in May 2025 and the maintainers said no fix will come [1](#s1). It is still listed as an archived image on Docker Hub [3](#s3). Glow says it has not seen this exploited yet [2](#s2).

## Why it matters

This is a supply-chain problem with a new twist. We used to worry about humans copy-pasting outdated tutorials. Now the agent does it for you, quietly, inside a config file you might never read.

## What to do

- **Check your MCP configs.** Look for `@modelcontextprotocol/server-*` packages and check whether each one is deprecated on npm [1](#s1).
- **Keep an approved list.** Glow's advice is to approve one official server per service and stop agents from adding others [1](#s1).
- **Review what your agent installs.** Treat an agent-written config file like a pull request from a new colleague: read it before you merge it.

## Try it yourself

I turned the first tip into a small script: <a href="/assets/tools/check-mcp-servers.mjs" download>check-mcp-servers.mjs</a>. It looks in the usual MCP config files for Claude Desktop, Claude Code, Cursor, VS Code, Windsurf and Codex CLI. For each server started with `npx`, it asks npm whether the package is deprecated.

You need Node 18 or newer (if you run MCP servers with `npx`, you already have it). Download the file, then run:

```bash
node check-mcp-servers.mjs
```

You can also pass a config file it doesn't know about: `node check-mcp-servers.mjs path/to/config.json`.

When I tested it on a sample config, npm itself confirmed the problem from this post. The archived servers come back flagged:

```text
  DEPRECATED  puppeteer   @modelcontextprotocol/server-puppeteer@2025.5.12
              npm says: Archived and unmaintained; no security guarantees.
  OK          filesystem  @modelcontextprotocol/server-filesystem@2.4.1
```

It only reads your config files and sends package names to the npm registry, never file contents or API keys. Servers run with Docker or a local script are listed as skipped, so check those yourself.

## My takeaway

"The agent set it up and it works" is not the same as "it's safe". Agents learn from old data, so they tend to install old software. If you let an agent touch your tooling, the boring review step is now part of the job.
