<img src="assets/icon-512.png" alt="StudioMeyer RAG" width="72" />

# StudioMeyer RAG

[English](README.md) · [Archiv verbinden](https://studiomeyer.io/de/services/rag) · [Einrichtung](https://rag.studiomeyer.io/docs) · [Whitepaper](#whitepaper) · [Beispiele](examples/README.md)

Frage deinen KI-Assistenten, welche Klausel sich zwischen zwei Vertragsfassungen geändert hat. StudioMeyer RAG durchsucht deine Dokumente, liefert die Originalpassagen und zeigt dir die jeweilige Version und bei PDFs die Seite der Fundstelle. StudioMeyer RAG ist ein eigenes StudioMeyer-Produkt für die Dokumentensuche und lässt sich zusammen mit StudioMeyer Memory nutzen.

Der gehostete MCP-Server unterstützt Streamable HTTP. Mit Free stehen 50 aktive Dokumente zur Verfügung.

```text
https://rag.studiomeyer.io/mcp
```

## Deine KI verbinden

Füge die Serveradresse als Remote-MCP-Connector hinzu. Melde dich mit Google, Discord oder per E-Mail an. Bei der Anmeldung per E-Mail kannst du den Link öffnen oder den achtstelligen Code im ursprünglichen Fenster eingeben. Wähle dein Archiv und prüfe die angeforderten Rechte, bevor du den Zugriff bestätigst. Mit einer Einladung kannst du einem gemeinsamen Archiv beitreten.

### Claude Desktop / Cowork

Öffne in den Einstellungen die Connectors und füge einen eigenen Connector namens StudioMeyer RAG mit der Serveradresse hinzu.

### Claude Code

```bash
claude mcp add --transport http studiomeyer-rag https://rag.studiomeyer.io/mcp
```

Öffne `/mcp` in Claude Code und wähle den Server zur Anmeldung aus.

### Codex

```bash
codex mcp add studiomeyer-rag --url https://rag.studiomeyer.io/mcp
codex mcp login studiomeyer-rag
```

### Cursor und VS Code

Übernimm den Servereintrag aus der [Cursor-Konfiguration](examples/cursor.json) in `.cursor/mcp.json` oder aus der [VS-Code-Konfiguration](examples/vscode.json) in `.vscode/mcp.json`. Behalte vorhandene Server bei und melde dich im Browser an, wenn dein Client dich dazu auffordert.

### Grok Bot

Sende diesen Prompt und öffne die Anmeldekarte im Chat.

> Verbinde StudioMeyer RAG für mich unter https://rag.studiomeyer.io/mcp. Lies nach der Anmeldung den rag_guide.

### ChatGPT

Dein Workspace muss eigene MCP-Server erlauben. Öffne im Web die Plugins, füge einen eigenen MCP-Server hinzu und verwende die Serveradresse. Wähle OAuth, melde dich an und prüfe die verfügbaren Werkzeuge.

## Im Chat ausprobieren

> Zeige mir meinen Tarif, die verbleibenden Dokumentplätze und die Werkzeuge, auf die ich in StudioMeyer RAG Zugriff habe. Lasse das Archiv unverändert.

Mit Schreibrechten kannst du das [Beispiel mit zwei Fassungen](examples/README.md) ausprobieren. Eine fiktive Bibliothek ändert darin ihre Öffnungszeiten. Für ein Dokument, das schon im Archiv liegt, kannst du zum Beispiel fragen, welche Rückgabefrist gilt und um das Originalzitat mit Titel, Revision und PDF-Seite bitten.

Die KI findet passende Stellen mit `search` und ruft sie mit `fetch` und der `passageId` ab. Beim Vergleich von Fassungen kann sie `includeHistory: true` verwenden. Wenn `evidence.status` den Wert `partial` oder `no_evidence` hat, lass dir die fehlenden Belege nennen. Bei PDF-Dateien zählen die physischen Seiten des Dokuments.

## Funktionen und Berechtigungen

- Texte speichern und frühere Fassungen für Zitate behalten.
- PDF, PowerPoint (PPTX), Excel (XLSX), PNG, JPEG oder WebP mit bis zu 20 MiB hochladen, sofern dein Client Dateiübertragungen unterstützt.
- Das Archiv durchsuchen und Originalpassagen, Gliederung und PDF-Seiten prüfen.
- Indexierung und Speicherverbrauch kontrollieren. Archivieren gibt einen aktiven Dokumentplatz frei, die früheren Fassungen belegen weiterhin Speicher.

Rufe `rag_guide` mit `{"topic":"quickstart","language":"de"}` auf. Das Thema `tools` zeigt die Werkzeuge für deine Verbindung. Mit Leserechten stehen zehn Werkzeuge zur Verfügung. Mit allen Berechtigungen sind es 17 bei Free und 18 bei Pro und Max.

| Berechtigung | Werkzeuge |
| --- | --- |
| `documents:read` | `rag_guide`, `search`, `fetch`, `status`, `list_documents`, `outline`, `upload_status`, `list_uploads`, `document_pages`, `workspace_usage` |
| `documents:write` | `save_report`, `revise_report`, `archive_document`, `cancel_ocr`, `request_ocr` |
| `uploads:write` + `documents:write` | `begin_upload`, `complete_upload`, `abort_upload` |

Die PDF-Texterkennung mit `request_ocr` setzt Pro oder Max voraus. Für Uploads brauchst du beide Schreibberechtigungen. Max bietet Platz für 5.000 aktive Dokumente und vier weitere Personen, Team und Custom gibt es auf Anfrage. [Tarife und Leistungsumfang](https://studiomeyer.io/de/services/rag)

## Was mit deinen Dokumenten passiert

Neue Free-, Pro- und Max-Archive teilen sich Dienst und PostgreSQL-Datenbank. Row Level Security trennt die Daten der Archive. Jedes Archiv hat eigene Schlüssel und ein eigenes Verzeichnis für Originaldateien. Bestehende dedizierte Installationen bleiben bestehen. Custom umfasst einen eigenen Container, eine eigene Datenbank und einen eigenen Speicher. Der Hosting-Standort wird vereinbart.

Volltextsuche und Texterkennung laufen auf dem Archivserver. Mit Pro und Max kann der Archivinhaber die semantische Suche im [RAG-Portal](https://rag.studiomeyer.io/) aktivieren. Dann werden Texte und Suchanfragen über OpenRouter an DeepInfra gesendet, um Qwen-Embeddings zu berechnen. Reranking und Bildbeschreibungen brauchen eine gesonderte Zustimmung. Dein KI-Assistent erhält die Passagen, die er abruft.

Die Prüfsumme `originalSha256` aus `document_pages` hilft, ein PDF-Original zu kontrollieren. `textHash` bezieht sich auf den extrahierten Text. Bei Bildern werden Metadaten vor der Speicherung entfernt.

## Whitepaper

[Deutsche Langfassung](https://studiomeyer.io/de/services/rag/whitepaper) · [Englische Zusammenfassung](https://studiomeyer.io/en/services/rag/whitepaper) · [Spanische Zusammenfassung](https://studiomeyer.io/es/services/rag/whitepaper)

Version 1.11 beschreibt auf Seite 4 die Trennung der Archive. Die Suchmessungen sind gegenüber 1.10 unverändert. Das Whitepaper erklärt, wie vollständig verschiedene Suchverfahren in festgelegten Tests die benötigten Belege gefunden haben und wo die Grenzen dieser Messungen liegen.

- [Aktuelle Ausgabe 1.11 auf GitHub](whitepaper/whitepaper-1.11-de.md)
- [PDF](https://studiomeyer.io/whitepapers/rag.pdf) · [Markdown](https://studiomeyer.io/whitepapers/rag.md) · [Testdaten](https://studiomeyer.io/whitepapers/rag.zip) · [SHA-256](https://studiomeyer.io/whitepapers/rag.zip.sha256)
- [Archiv der Ausgaben 1.5 bis 1.10](whitepaper/README.md)

## Screenshots

![RAG Produktübersicht](assets/screenshots/rag-product-overview.png)

![Vom Dokument zur belegten Antwort](assets/screenshots/rag-document-to-answer-workflow.png)

![MCP-Verbindung](assets/screenshots/rag-mcp-quick-connect.png)

## Über das Projekt

[StudioMeyer](https://studiomeyer.io) betreibt den gehosteten Dienst. Die [MIT-Lizenz](LICENSE) gilt für die Connector-Dokumentation, Konfigurationsbeispiele und Doku-Werkzeuge. Der gehostete Dienst und das Whitepaper liegen außerhalb dieses Lizenzumfangs.

[Produktdaten](product-manifest.json) · [MCP-Registry](server.json) · [Änderungen](CHANGELOG.md) · [Weitere Connectoren](ECOSYSTEM.md) · [Sicherheit melden](SECURITY.md)

---

StudioMeyer · Ein Gehirn für deine KI · [studiomeyer.io](https://studiomeyer.io)
