# StudioMeyer RAG connector

## 0.8.0 (2026-12-31)

- Errors say what went wrong and which argument to correct.
- The sign-in pages have the StudioMeyer design.
- On results with images only, more questions get a note when no image supports the subject. The note can be wrong, so check the original.
- Tools, plans and permissions stay as they are.

## 0.7.0 (2026-12-30)

- Upload PowerPoint (PPTX) and Excel (XLSX) files of up to 20 MiB. Citations name the slide, or the sheet and its cell range. Speaker notes stay out unless you set `includeNotes` in `begin_upload`.
- New subscriptions: Free with 50 active documents, Pro with 1,500 and Max with 5,000 for the owner and up to three more people. Team and Custom are available on request. Existing contracts stay as they are.

## 0.6.0 (2026-12-21)

- New Free, Pro and Team archives share one service and one PostgreSQL database with enforced Row Level Security. Keys, consent settings, search services and usage limits are separate for each archive. Each archive has its own folder for original files.
- Existing dedicated installations stay in place. With Custom, a company gets its own container, database and storage at a location agreed with StudioMeyer.
- [Whitepaper 1.11](whitepaper/whitepaper-1.11-de.md) explains archive separation on page 4. Search methods and measurements are unchanged. Page 12 still compares versions 0.5.6 and 0.5.7.

## 0.5.7 (2026-12-20)

- Search can look for additional sections in up to two retrieved revisions. The extra lookup runs locally, including after hybrid search.
- Comparison warnings now account for the requested property, matching source and time frame. Check each original before citing it.
- [Whitepaper 1.10](whitepaper/whitepaper-1.10-de.md) reports passage coverage and warnings on page 12.

## 0.5.6 (2026-12-20)

- Local search can bring together sections about the same property when comparing two documents or two versions.
- The evidence check can flag a stock count when the question asks how much fits at once. Check the original before quoting a number.
- [Whitepaper 1.9](whitepaper/whitepaper-1.9-de.md) reports both the recorded and reconstructed full-text comparisons on page 12.

## 0.5.5 (2026-12-20)

- Local search can bring forward a passage from the same revision when it contains the kind of value requested, such as a duration or a count.
- A total may leave a question about a subset unanswered. The connector can flag these partial matches and still return the source.
- [Whitepaper 1.8](whitepaper/whitepaper-1.8-de.md) compares three releases on the same recorded inputs. See page 12 for results and limitations.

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
