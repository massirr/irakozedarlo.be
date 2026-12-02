#!/usr/bin/env node
// check-mcp-servers.mjs
//
// Finds the MCP servers your AI tools are configured to run, and asks npm
// whether each package is deprecated (archived servers are marked this way).
// Companion to: https://irakozedarlo.be/blog/coding-agents-install-abandoned-mcp-servers/
//
// Usage:   node check-mcp-servers.mjs [extra-config-file ...]
// Needs:   Node 18+ (uses built-in fetch). No dependencies, no install.
// Privacy: only reads config files; sends package NAMES to registry.npmjs.org,
//          never your file contents, env vars or API keys.
// Exit:    0 = nothing deprecated, 1 = deprecated package found, 2 = error.

import { readFileSync, existsSync } from 'node:fs';
import { homedir, platform } from 'node:os';
import { join, resolve } from 'node:path';

const HOME = homedir();
const APPDATA = process.env.APPDATA || join(HOME, 'AppData', 'Roaming');
const cwd = process.cwd();

// Where common tools keep their MCP config. Missing files are skipped.
const CANDIDATES = [
  // Claude Desktop
  platform() === 'darwin' && join(HOME, 'Library/Application Support/Claude/claude_desktop_config.json'),
  platform() === 'win32' && join(APPDATA, 'Claude', 'claude_desktop_config.json'),
  platform() === 'linux' && join(HOME, '.config/Claude/claude_desktop_config.json'),
  // Claude Code (user config + project config)
  join(HOME, '.claude.json'),
  join(cwd, '.mcp.json'),
  // Cursor
  join(HOME, '.cursor', 'mcp.json'),
  join(cwd, '.cursor', 'mcp.json'),
  // VS Code (workspace)
  join(cwd, '.vscode', 'mcp.json'),
  // Windsurf
  join(HOME, '.codeium', 'windsurf', 'mcp_config.json'),
  // Codex CLI (TOML)
  join(HOME, '.codex', 'config.toml'),
].filter(Boolean);

const extra = process.argv.slice(2).map((p) => resolve(p));
const files = [...new Set([...CANDIDATES, ...extra])].filter((f) => existsSync(f));

// ---- 1. Collect server definitions -------------------------------------

/** Walk any JSON shape and collect objects that look like MCP server entries. */
function collectFromJson(node, path, out) {
  if (!node || typeof node !== 'object') return;
  for (const key of ['mcpServers', 'servers']) {
    const group = node[key];
    if (group && typeof group === 'object' && !Array.isArray(group)) {
      for (const [name, def] of Object.entries(group)) {
        if (def && typeof def === 'object' && (def.command || def.args)) {
          out.push({ name, command: def.command || '', args: def.args || [], where: path });
        }
      }
    }
  }
  for (const [key, value] of Object.entries(node)) {
    if (key !== 'mcpServers' && key !== 'servers') {
      collectFromJson(value, path, out);
    }
  }
}

/** Minimal reader for Codex's [mcp_servers.<name>] TOML tables. */
function collectFromToml(text, path, out) {
  let current = null;
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.trim();
    const table = line.match(/^\[mcp_servers\.("?)([^"\]]+)\1\]$/);
    if (table) {
      current = { name: table[2], command: '', args: [], where: path };
      out.push(current);
      continue;
    }
    if (line.startsWith('[')) { current = null; continue; }
    if (!current) continue;
    const cmd = line.match(/^command\s*=\s*"([^"]*)"/);
    if (cmd) current.command = cmd[1];
    const args = line.match(/^args\s*=\s*\[(.*)\]/);
    if (args) current.args = [...args[1].matchAll(/"([^"]*)"/g)].map((m) => m[1]);
  }
}

const servers = [];
let readErrors = 0;
for (const file of files) {
  try {
    const text = readFileSync(file, 'utf8');
    if (file.endsWith('.toml')) collectFromToml(text, file, servers);
    else collectFromJson(JSON.parse(text), file, servers);
  } catch (err) {
    readErrors++;
    console.error(`! Could not read ${file}: ${err.message}`);
  }
}

// ---- 2. Work out which npm package each server runs ---------------------

const RUNNERS = new Set(['npx', 'npx.cmd', 'pnpm', 'bunx', 'yarn']);

/** "pkg", "pkg@1.2.3", "@scope/pkg@latest" -> "pkg" / "@scope/pkg" */
function stripVersion(spec) {
  const at = spec.lastIndexOf('@');
  return at > 0 ? spec.slice(0, at) : spec;
}

function npmPackageOf(server) {
  const cmd = String(server.command).split(/[\\/]/).pop();
  const args = (server.args || []).map(String);
  let rest = args;
  if (cmd === 'cmd' && args[0]?.toLowerCase() === '/c') rest = args.slice(1); // Windows: cmd /c npx ...
  else if (!RUNNERS.has(cmd)) return null;                                     // node, uvx, docker, ...
  if (rest.length && RUNNERS.has(rest[0])) rest = rest.slice(1);
  if (rest[0] === 'dlx' || rest[0] === 'exec') rest = rest.slice(1);             // pnpm dlx / yarn dlx
  const spec = rest.find((a) => !a.startsWith('-'));
  if (!spec || spec.includes('/') && !spec.startsWith('@') || spec.startsWith('.')) return null; // local paths
  return stripVersion(spec);
}

// ---- 3. Ask npm ----------------------------------------------------------

async function npmStatus(pkg) {
  const url = 'https://registry.npmjs.org/' + pkg.replace('/', '%2F');
  const res = await fetch(url, { headers: { accept: 'application/vnd.npm.install-v1+json' } });
  if (res.status === 404) return { state: 'missing' };
  if (!res.ok) throw new Error(`npm registry answered ${res.status}`);
  const data = await res.json();
  const latest = data['dist-tags']?.latest;
  const deprecated = latest && data.versions?.[latest]?.deprecated;
  return deprecated ? { state: 'deprecated', latest, note: deprecated } : { state: 'ok', latest };
}

// ---- 4. Report -----------------------------------------------------------

console.log(`Scanned ${files.length} config file(s):`);
for (const f of files) console.log(`  - ${f}`);
if (!files.length) console.log('  (none found; pass a config file path as an argument)');
console.log('');

if (!servers.length) {
  console.log(readErrors ? 'No MCP servers found, but some config files could not be read (see above).'
                         : 'No MCP servers configured. Nothing to check.');
  process.exit(readErrors ? 2 : 0);
}

let deprecatedCount = 0;
let failed = readErrors > 0;
const cache = new Map();

for (const server of servers) {
  const pkg = npmPackageOf(server);
  const label = `${server.name}`.padEnd(22);
  if (!pkg) {
    const how = server.command || 'no command';
    console.log(`  SKIP        ${label} not an npm package (${how})${how.endsWith('docker') ? ': check the image yourself' : ''}`);
    continue;
  }
  try {
    if (!cache.has(pkg)) cache.set(pkg, await npmStatus(pkg));
    const s = cache.get(pkg);
    if (s.state === 'deprecated') {
      deprecatedCount++;
      console.log(`  DEPRECATED  ${label} ${pkg}@${s.latest}`);
      console.log(`              npm says: ${s.note}`);
      console.log(`              in: ${server.where}`);
    } else if (s.state === 'missing') {
      console.log(`  NOT FOUND   ${label} ${pkg} (not on the public npm registry)`);
    } else {
      console.log(`  OK          ${label} ${pkg}@${s.latest}`);
    }
  } catch (err) {
    failed = true;
    console.log(`  ERROR       ${label} ${pkg}: ${err.message}`);
  }
}

console.log('');
if (deprecatedCount) {
  console.log(`${deprecatedCount} deprecated server(s) found. Remove them or replace them with a maintained`);
  console.log('server from the service\'s own vendor, then restart your AI tool.');
  process.exit(1);
}
console.log(failed ? 'Some checks failed; see the errors above.' : 'No deprecated npm MCP servers found.');
process.exit(failed ? 2 : 0);
