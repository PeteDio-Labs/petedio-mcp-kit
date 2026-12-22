# petedio-mcp-kit

The shared core for PeteDio MCP servers, extracted from `reflex` `src/mcp-kit` (PET-924). It holds one
JSON-RPC handler, the Cloudflare Access verifier, read and write tiers, redaction and a contract test suite.
`src/README.md` describes the API and the standard it implements.

- Bun and TypeScript only. The one runtime dependency is `zod`.
- To use it, import from `petedio-mcp-kit` once a consumer pins this repo. Until `reflex` and `petedio-media-control` move onto it, each keeps its own copy.
- Run `bun run lint && bun run typecheck && bun test` before you push. CI runs the same three.
- Tests stay offline.
