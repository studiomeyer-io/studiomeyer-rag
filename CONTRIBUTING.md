# Contributing

This repository covers the hosted StudioMeyer RAG connector, its documentation and public examples. Use fictional documents when reporting problems. Follow the [security policy](SECURITY.md) for private reports.

## Check a change

Edit `templates/README.md.in` for the main guide and `product-manifest.json` for release facts. Keep the public tool list consistent with the hosted connector. Use Node.js 22 or later. No package installation is required.

```sh
node scripts/sync-product-facts.mjs
node scripts/sync-product-facts.mjs --check
```

The first command updates the README, the MCP Registry manifest and both editor examples. The second checks their contents and verifies the whitepaper digest. If you have the [MCP Registry publisher](https://github.com/modelcontextprotocol/registry) installed, run `mcp-publisher validate` from the repository root.

Read the diff before submitting. Include only public material. Leave out local settings, logs, personal data and connection credentials. Link to new research editions using the original publication and preserve earlier editions.
