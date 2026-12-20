# StudioMeyer RAG connector

## 0.5.4 (2026-12-20)

- Local search can bring a passage with a matching word fragment into the first five results from the same document revision. No extra model call is needed.
- A full case ID helps distinguish similar references. Check the original when a price or port number is missing or belongs to another service.
- [Whitepaper 1.7](whitepaper/whitepaper-1.7-de.md) reports the offline comparison on page 12 and separates it from the earlier studies.

## Whitepaper 1.6 (2026-12-20)

- [Compare two versions of a library policy](examples/README.md) using the same exercise as the [German whitepaper](whitepaper/whitepaper-1.6-de.md).
- Check a PDF against its original file hash and follow a citation to the physical page. The new examples cover PNG, JPEG and WebP text recognition.
- The measurement tables and data package are unchanged. The hosted connector remains at 0.5.3.

## 0.5.3 (2026-12-20)

First public edition of the connector documentation, matching the hosted archive.

- Connect over Streamable HTTP and sign in through your browser.
- See all available permissions, plan differences and the two-version citation example.
- Archiving frees an active document slot. Earlier revisions remain stored.
- A paused model job now explains why it is waiting. Full-text search can still return results.
- Read [whitepaper 1.5](whitepaper/whitepaper-1.5-de.md) and check the [published measurements](https://studiomeyer.io/whitepapers/rag.zip).

Server versions and research editions have separate numbering.
