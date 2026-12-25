# StudioMeyer connectors

| Connector | What to use it for | MCP address |
| --- | --- | --- |
| [StudioMeyer RAG](README.md) | Find and verify the source of a statement in a text, PDF or image. | `https://rag.studiomeyer.io/mcp` |
| [StudioMeyer Memory](https://github.com/studiomeyer-io/studiomeyer-memory) | Remember a project decision across conversations. | `https://memory.studiomeyer.io/mcp-base` |
| [StudioMeyer CRM](https://github.com/studiomeyer-io/studiomeyer-crm) | Keep track of contacts, deals and next steps. | `https://crm.studiomeyer.io/mcp` |

Connect each service separately. Give the assistant access only to the archives and records it needs.

For example, you can ask RAG to check which revision changed the Friday closing time. After reviewing the source, you could ask Memory to keep a short summary with the revision reference. Decide what to share before moving content between services.
