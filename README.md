# Qwoted Learn

Workspace for the Qwoted Learn initiative: code, notes, and **second-brain capture in [Mem](https://mem.ai/)** via the official Mem It API.

## Setup

1. Clone the repo (you already have it if you are reading this locally).
2. Copy environment template and add your Mem API key (from Mem → Settings → API):

   ```bash
   cp .env.example .env.local
   ```

3. After a meaningful session, write a short synopsis (see `docs/mem-synopsis-template.md`) and send it to Mem:

   ```bash
   npm run mem:synopsis -- docs/last-session.md
   ```

   Or pipe:

   ```bash
   cat docs/last-session.md | npm run mem:synopsis
   ```

Requires **Node 20+** (uses built-in `fetch`).

## Mem MCP in Cursor

This repo includes `.cursor/mcp.json` pointing at Mem’s hosted MCP: `https://mcp.mem.ai/mcp`.

1. Open this folder as the Cursor workspace root (or merge the `mem` entry into `~/.cursor/mcp.json` for other roots — see `docs/cursor-mem-mcp.md`).
2. **Restart Cursor** so MCP reloads.
3. Complete the **OAuth** sign-in when Cursor prompts (Mem MCP does not use `MEM_API_KEY` in MCP config; that key is only for the REST “Mem It” script above).

Details: `docs/cursor-mem-mcp.md`

## Cursor rules

Project conventions and Mem workflow live in `.cursor/rules/`. The AI is instructed to produce session summaries and to use Mem as the indexed second brain (replacing Obsidian in prior workflows).

## Security

- Never commit `.env.local` or paste `MEM_API_KEY` into chat, rules, or source files.
- If a key is exposed, rotate it in Mem settings immediately.

## Links

- **GitHub:** https://github.com/Synthminds/Qwoted-Learn  
- **Mem API docs:** https://docs.mem.ai/guides/get-started/quickstart  
