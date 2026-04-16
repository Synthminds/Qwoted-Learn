# Mem MCP in Cursor

Official Mem docs: [MCP setup](https://docs.mem.ai/mcp/setup) · [Security](https://docs.mem.ai/mcp/security-best-practices.md) · [Supported tools](https://docs.mem.ai/mcp/supported-tools.md)

## What this repo configures

`.cursor/mcp.json` registers Mem’s **hosted** MCP server:

- URL: `https://mcp.mem.ai/mcp` (only use this host for MCP)

## One-time auth (OAuth)

Mem MCP uses **OAuth**, not your REST `MEM_API_KEY` in `mcp.json`.

1. **Restart Cursor** after adding or changing `.cursor/mcp.json`.
2. Open **Settings → MCP** (or **Cursor Settings → Features → Model Context Protocol**).
3. Find **mem** and complete the **browser sign-in** / consent flow when Cursor prompts you.
4. If tools do not appear: disconnect/reconnect Mem, confirm the URL is exactly `https://mcp.mem.ai/mcp`, and check **Output → MCP Logs**.

## REST API vs MCP

| Mechanism | Auth | Use for |
|-----------|------|---------|
| `npm run mem:synopsis` + `scripts/mem-synopsis.mjs` | `MEM_API_KEY` in `.env.local` | One-shot “Mem It” ingest from markdown files |
| Mem MCP in Cursor | OAuth in Cursor | Search/create/update notes and collections from chat |

Keep `MEM_API_KEY` only in `.env.local` for the script. Do not put API keys into `mcp.json`.

## Global vs project

This repo ships `.cursor/mcp.json` so opening **Qwoted-Learn** as the workspace root registers Mem.

To use Mem MCP **when another folder is the workspace root** (for example `Cur_Proj`), merge the same `mem` entry into `~/.cursor/mcp.json` under `mcpServers` — but avoid defining `mem` twice in both global and project at once, or Cursor may register duplicate servers.

## Official redirect URL (if Mem asks)

Cursor uses: `cursor://anysphere.cursor-mcp/oauth/callback` — register it if Mem’s OAuth app settings require an allowlisted redirect.
