# Wie zuverlässig findet ein Dokumentenarchiv den Originalbeleg?

**StudioMeyer Dokumentenarchiv · Whitepaper 1.11 · 21. Dezember 2026**

Eine KI kann das richtige Dokument nennen und trotzdem die falsche Fassung zitieren. Wir haben gemessen, wie oft sich **alle erforderlichen Aussagen** anhand der ersten fünf Treffer belegen lassen.

Am 11. Dezember erhielten fünf Suchverfahren dieselben 80 Fragen zu einem erfundenen Leiharchiv. Für 72 Fragen gab es eine belegbare Antwort. Die Volltextsuche fand bei 29 alle nötigen Stellen. Mit angeforderter Nachsortierung (Reranking) waren es bei OpenAI 53, bei Qwen 51. Acht der 51 gelangen trotz Zeitüberschreitungen. Bei allen acht Fragen zu fehlenden Angaben lieferten alle fünf Verfahren sachfremde Treffer.

Sechs Fragen verlangten Belege aus zwei Ausgaben desselben Hefts. Mit Reranking gelang der vollständige Vergleich in keinem der sechs Fälle. Am 13. Dezember ordneten wir die gespeicherten Treffer neu. In beiden Konfigurationen mit Reranking waren danach fünf der sechs Vergleiche vollständig belegt. Für diese Nachrechnung kannten wir die Fragen und Ergebnisse bereits.

Auch die beiden Folgetests U und V liefern **Entwicklungswerte**. In U fanden sich zuletzt bei 147 von 160 beantwortbaren Fragen mit OpenAI und Reranking alle Belege. Ein Blindtest mit echten internen Dokumenten ist vorbereitet. Die menschliche Prüfung steht noch aus.

## Vom Original zur Fundstelle

Über das Model Context Protocol (MCP) verbindest du deine KI mit dem StudioMeyer-Dokumentenarchiv. Du kannst Texte, PDF-Dateien und Bilder ablegen. Die Suche liefert zu jedem Treffer die Textstelle, das Dokument und die Kennung der Fassung. Über diese Kennung kannst du den damaligen Wortlaut auch nach einer Änderung abrufen.

PDF-Dateien dürfen derzeit bis zu 20 MiB groß sein. Der Server liest die vorhandene Textschicht. In Pro und Team können Mitglieder mit Schreibzugriff die lokale Texterkennung für Seiten ohne auslesbare Textschicht starten. Daraus entsteht eine neue Textfassung mit Verweisen auf die physischen PDF-Seiten. Unter beiden Fassungen bleibt die ursprüngliche PDF-Datei bytegleich abrufbar. Erstreckt sich eine Passage über mehrere Seiten, kann der Client die einzelnen Seitenbelege öffnen. Eine gedruckte Seitenzahl kann von der Position im PDF abweichen.

Wo trifft sich die Gruppe, wenn der Innenhof gesperrt ist? Auf der zweiten physischen Seite einer Bildanlage aus dem PDF-Versuch steht „Bei gesperrtem Innenhof wartet die Gruppe an der Zinnglocke.“ [Synthetische Bildanlage, Seite 2](https://studiomeyer.io/docs/dokumentenarchiv/P06.pdf#page=2)

**Zwei Fassungen selbst prüfen.** Im [Beispiel auf GitHub](https://github.com/studiomeyer-io/studiomeyer-rag/tree/main/examples) schließt der Lesesaal der fiktiven Cedar Library freitags zunächst um 18 Uhr, nach einer Änderung um 20 Uhr. Die Leihfrist bleibt bei 14 Tagen. Zu den Öffnungszeiten am Samstag sagt keine Fassung etwas.

Am 20. Dezember haben wir das Beispiel in einem getrennten Testarchiv über MCP durchgespielt. Die Volltextsuche lieferte die aktuelle Fassung. Mit `includeHistory` fanden wir beide. Über die jeweilige `passageId` ließ sich der genaue Wortlaut öffnen. Das ist ein einzelner Funktionstest. Die Vergleichswerte der folgenden Kapitel stammen aus eigenen Messreihen.

In Free ist Platz für zehn aktive Dokumente. Archivierst du eines, wird ein Platz frei. Das Original und seine Fassungen belegen weiterhin Speicher. Zum Wiederherstellen brauchst du einen freien Platz.

## Welche Texte werden übertragen?

**Archivtrennung ab Version 0.6.0.** Neue Archive in Free, Pro und Team teilen sich einen Dienst und eine PostgreSQL-Datenbank. PostgreSQL erzwingt die Trennung auf Zeilenebene (Row Level Security). Jedes Archiv hat eigene Schlüssel und einen eigenen Ordner für Originale. Einwilligungen, Suchdienste und Limits gelten je Archiv.

Bestehende Einzelinstallationen bleiben erhalten. Mit Custom erhält eine Firma einen eigenen Container, eine eigene Datenbank und eigenen Speicher. Den Standort vereinbaren wir individuell. Alle Varianten nutzen dieselbe Codebasis.

Jedes Archiv startet mit lokaler Volltextsuche. In Free bleibt die Suche lokal. In Pro und Team kannst du als Inhaber die Suche nach Bedeutung aktivieren. Öffne [StudioMeyer RAG](https://rag.studiomeyer.io/), melde dich wie in deiner MCP-App an und wähle **Suchdienste verwalten**.

| Dienst | Übermittelte Inhalte und Zweck |
|---|---|
| OpenRouter-Embeddings | Mit deiner Einwilligung sendet das Archiv Dokumenttexte und Suchfragen über OpenRouter an DeepInfra. Dort berechnet Qwen die Suchvektoren. |
| OpenRouter-Reranking | Mit einer zweiten Freigabe erhält das Modell über OpenRouter die Suchfrage und ausgewählte Textstellen. Es sortiert die Treffer nach Relevanz. |
| OpenAI im Vergleichstest | Für den Vergleich berechnete OpenAI Vektoren aus den Testdokumenten und Fragen. Kundenarchive nutzen dafür Qwen über OpenRouter. |

Die hybride Suche kombiniert Volltext und Vektorsuche. Fällt die Nachsortierung aus, bleibt die kombinierte Reihenfolge erhalten. Fehlt der Suchvektor, liefert das Archiv Volltexttreffer. Die Felder `mode`, `degraded` und `reason` zeigen, wie die Suche verlief.

Mit `status` siehst du, ob der Text durchsuchbar ist und warum ein Modellauftrag pausiert. Je Archiv teilen sich die externen Dienste monatlich 2.000 Aufrufe und 32 MiB Eingabedaten. Bereits versandte Eingaben zählen auch bei einer Störung. Nach einem bestätigten Widerruf startet kein neuer Versand für diesen Zweck. [Anleitung und Einwilligung](https://rag.studiomeyer.io/docs)

## Wie findet die Suche ein Bild?

Auf einem Flyer steht „Sommerfest“. Wer nach diesem Wort sucht, kann den Flyer über die lokale Texterkennung finden. Wer nach dem gelben Segelboot im Hintergrund fragt, braucht einen Hinweis auf das Motiv. Das kann eine eigene Notiz sein oder eine automatisch erzeugte Bildbeschreibung.

Das Archiv nimmt PNG, JPEG und WebP bis 20 MiB an. Es prüft das Dateiformat und entfernt Metadaten wie GPS-Koordinaten. Jede Fassung hat eine eigene Kennung. Der Prüfsummenvergleich bezieht sich auf die bereinigte Datei. Die Bildpunkte selbst können weiterhin sensible Angaben wie Gesichter, Namen oder Adressen zeigen.

**Die Freigabe gilt pro Arbeitsbereich.** Ohne Freigabe zur Bildbeschreibung bleiben die Bilddaten im Archiv. Die lokale Texterkennung liest sichtbare Schrift. Für die Übermittlung von Texten an Suchdienste gelten die separaten Einstellungen auf der vorigen Seite.

Mit Freigabe erhält Google Vertex AI über OpenRouter eine verkleinerte Kopie. Gemini beschreibt das Motiv. Das Archiv kennzeichnet maschinelle Beschreibungen und speichert das verwendete Modell. Wer die Freigabe widerruft, stoppt weitere Übermittlungen für diesen Zweck. Bereits gespeicherte Beschreibungen bleiben erhalten.

**Datei prüfen.** Bei PDFs zeigt `document_pages` die Prüfsummen der Originaldatei (`originalSha256`) und des extrahierten Textes (`textHash`).

Am 20. Dezember fand die lokale Texterkennung das gesuchte Wort in allen drei Testbildern (PNG, JPEG und WebP). Ein PDF-Treffer führte zur richtigen Seite 2. Die heruntergeladene Datei stimmte bytegenau mit der hochgeladenen PDF überein.

Die Suche vergleicht Texte. Eine Beschreibung kann etwas übersehen oder ein Detail erfinden. Prüfe deshalb die Vorschau oder öffne die gespeicherte Fassung. Die folgenden Messwerte zu Text und PDF erlauben keine Aussage zur Trefferquote bei Bildern.

## Wie wurden die Sollstellen bestimmt?

**PDF-Test.** Zehn synthetische PDF-Fassungen aus acht Dokumentfamilien enthielten Text, Tabellen, Bild- und Mischseiten. Zwei Familien kamen in je zwei Fassungen vor. Für die Annotation durch KI bewerteten zwei Modelle verschiedener Familien unabhängig die Originale, ohne Suchergebnisse zu sehen. Bei der Antwortbarkeit stimmten sie in 30/30 Fällen überein (Cohens κ 1,0000). Bei der Relevanz der 20 physischen Seiten für jede Frage waren es 598/600 (κ 0,9670). Die vollständigen Belegsätze waren in 24/30 Fällen identisch. Über die sechs Abweichungen entschied vor der Suche ein menschlicher Prüfer. Bei Fragen zu Zeitraum oder Gültigkeit gehörte der Gültigkeitssatz zum Beleg. Für die übrigen Fragen genügte die unmittelbar antwortende Stelle.

Vier Fragen hatten keine belegbare Antwort. Unter den 26 beantwortbaren fand Volltext bei 23 alle verlangten Belege in den ersten fünf Treffern, die hybride Suche bei 24. Ein zusätzlicher interner Lauf auf einer Kopie derselben Indizes prüfte die Konsistenz des gemeinsamen Suchcodes.

**Leiharchiv.** Zwölf erfundene Standorte führten je sechs Leihsets. Zu jedem der 72 aktuellen Hefte gehörten neun Sachfelder. Das ergab 648 aktive Passagen. Einschließlich zwölf älterer Hefte umfasste der Bestand 84 Revisionen und 756 Passagen. Für jede der 90 Sollstellen gab das vorab festgelegte Inventar den vollständigen Antwortsatz, die Revision und den Zeichenbereich vor. Eine menschliche Annotation gab es hier nicht.

Zu den 80 Fragen gehörten 24 direkte Fragen, 24 Umschreibungen, zwölf Vergleiche zwischen Heften, sechs Fragen zu einer früheren Ausgabe, sechs Vergleiche zwischen alter und aktueller Ausgabe sowie acht Fragen nach fehlenden Angaben. Korpus, Fragen, Sollstellen und Auswertungsregeln wurden vor der ersten Messung versiegelt.

## Wie häufig waren die Belege vollständig?

**Vollbeleg@5** zählt eine Frage genau dann, wenn sämtliche Sollstellen in der richtigen Fassung unter den ersten fünf Treffern liegen. Abschnitt@1 und Abschnitt@5 mitteln je Frage den Anteil gefundener Sollstellen. Dokument@10 misst den Anteil der gesuchten Revisionen unter den ersten zehn Treffern. MRR@10 mittelt den Kehrwert des Rangs der ersten richtigen Passage. Bei fehlendem Treffer zählt null. Die Tabelle zeigt die ursprüngliche Messung vom 11. Dezember für die 72 beantwortbaren Fragen zum Leiharchiv.

| Suchweg | Abschnitt@1 | Abschnitt@5 | MRR@10 | Dokument@10 | Vollbeleg@5 |
|---|---:|---:|---:|---:|---:|
| Volltext | 0,2083 | 0,4653 | 0,3778 | 0,9097 | 29/72 |
| OpenAI | 0,4861 | 0,7083 | 0,6756 | 0,9583 | 46/72 |
| OpenAI + Reranking | 0,4722 | 0,7986 | 0,7060 | 0,9861 | 53/72 |
| Qwen | 0,5278 | 0,7639 | 0,7076 | 1,0000 | 52/72 |
| Qwen + Reranking | 0,4375 | 0,7986 | 0,6671 | 0,9653 | 51/72 |
| Unabhängiges BM25 | 0,2917 | 0,4792 | 0,4647 | 0,9028 | 29/72 |
| Eine feste Zufallsziehung | 0,0000 | 0,0139 | 0,0035 | 0,1042 | 1/72 |

BM25 ist eine eigenständige lexikalische Vergleichsrechnung auf den Originaltiteln und Abschnitten. Der rechnerische Erwartungswert für einen zufälligen Vollbeleg unter den ersten fünf Treffern lag bei 0,57 Prozent. Er berücksichtigt je Frage die Zahl der nötigen Sollstellen und die zulässigen aktuellen oder historischen Passagen.

Bei den 24 Umschreibungen gelangen dem Volltext sieben Vollbelege, OpenAI ohne und mit Reranking 16 bzw. 20 und Qwen ohne und mit angefordertem Reranking 17 bzw. 21. Beim Vergleich der beiden OpenAI-Konfigurationen über alle Fragen gewannen zwölf Fragen durch Reranking einen Vollbeleg, fünf verloren ihn.

## Was passiert bei Zeitüberschreitungen?

Die Messung vom 11. Dezember erfasste 400 Suchaufrufe mit je 80 Fragen in fünf Konfigurationen. Bei 380 Aufrufen war der angeforderte Suchweg vollständig verfügbar. Alle 400 lieferten eine MCP-Antwort. Die Auswertung zählt jede Antwort unter der ursprünglich gewählten Konfiguration.

| Konfiguration | Geplanter Weg vollständig | Beobachteter Rückfall |
|---|---:|---|
| Volltext, OpenAI, OpenAI + Reranking | je 80/80 | Keiner in diesen drei Konfigurationen. |
| Qwen | 79/80 | Eine Zeitüberschreitung beim Embedding führte zur Volltextsuche. |
| Qwen + Reranking | 61/80 | 18 Zeitüberschreitungen beim Embedding führten zur Volltextsuche. Bei einer Zeitüberschreitung im Reranking blieb die kombinierte Reihenfolge erhalten. |

Von den 51 Vollbelegen bei Qwen mit angefordertem Reranking kamen 43 aus vollständig ausgeführten Modellsuchen, sieben aus der Volltextsuche und einer aus der kombinierten Suche ohne Reranking. Welche Ergebnisse dieselben Modelle ohne die Zeitüberschreitungen geliefert hätten, bleibt offen.

Bei allen acht Fragen nach fehlenden Angaben präsentierte jedes der fünf Verfahren sachfremde Treffer. Die Suche selbst formulierte keine Antwort. Wer aus den Treffern eine Antwort ableitet, muss prüfen, ob die Fundstelle die Aussage tatsächlich trägt.

Bei den sechs Vergleichen alter und aktueller Hefte erreichten Volltext 2/6, OpenAI 1/6 und Qwen 3/6 Vollbelege. Beide Verfahren mit angefordertem Reranking erreichten 0/6.

## Wie kamen beide Fassungen in die ersten fünf Treffer?

Im Herbstheft 2035 gab Riedwinkel 28 Leihsätze „Sternlaterne“ frei, im Frühjahrsheft 2036 nur noch 17. Bei Frage S002 stand das Frühjahrsheft mit Reranking jeweils auf Platz 1. Der zweite Beleg lag bei OpenAI auf Platz 8 und bei Qwen auf Platz 9.

In der ersten Nachrechnung galt für ausdrückliche Fassungsvergleiche eine einfache Regel. Bei zugelassener Historie und erfolgreichem Reranking prüften wir die ersten zehn Treffer. Steht die erste andere Fassung des führenden Dokuments auf Rang 6 bis 10, rückt sie auf Platz 5. Die ersten vier Treffer bleiben erhalten.

| Mit Reranking | Vergleiche vorher | Danach | Alle vorher | Danach |
|---|---:|---:|---:|---:|
| OpenAI | 0/6 | 5/6 | 53/72 | 58/72 |
| Qwen | 0/6 | 5/6 | 51/72 | 56/72 |

Am 13. Dezember haben wir die Regel an den 400 bekannten Ranglisten ohne neue Modellaufrufe nachgerechnet. Elf Listen änderten sich. Zehn gewannen einen Vollbeleg. Bei S004 fehlte in beiden Verfahren eine nötige Passage unter den ersten zehn Treffern. Qwen rückte hier eine zweite Fassung des falschen Hefts vor.

Wir haben die Regel an diesen sechs Vergleichen entwickelt. Die folgenden Versuche untersuchen mehrere Änderungen zusammen. Welchen Anteil diese einzelne Regel daran hat, bleibt offen.

## Was zeigen die Entwicklungswerte aus U und V?

Für U entstanden 200 deutsche Fragen zu den bekannten Leihheften. 160 waren beantwortbar. Sie umfassten je 40 Umschreibungen, Vergleiche zwischen Heften und Vergleiche zweier Fassungen sowie je 20 Fragen zur aktuellen oder früheren Ausgabe. V folgte nach der ersten Auswertung von U mit 64 deutschen und 16 englischen Fragen. Die 40 beantwortbaren Fragen waren Umschreibungen. In beiden Sätzen fehlten für jeweils 40 Fragen die Angaben im Archiv.

Die Tabelle zeigt Vollbeleg@5. Für jede Frage und jeden Suchweg verglichen wir den Ausgangsstand mit dem ersten Entwurf und dem überarbeiteten Stand. Identische Eingaben nutzten dieselben Suchvektoren und Ergebnisse der Nachsortierung, einschließlich der Ausfälle.

| Suchweg | U Ausgang | U Entwurf | U zuletzt | V Ausgang | V Entwurf | V zuletzt |
|---|---:|---:|---:|---:|---:|---:|
| Volltext | 61/160 | 67/160 | 82/160 | 29/40 | 27/40 | 29/40 |
| OpenAI | 93/160 | 108/160 | 133/160 | 34/40 | 38/40 | 39/40 |
| OpenAI + Reranking | 93/160 | 117/160 | 147/160 | 36/40 | 39/40 | 40/40 |
| Qwen | 116/160 | 120/160 | 134/160 | 37/40 | 37/40 | 37/40 |
| Qwen + Reranking | 97/160 | 111/160 | 144/160 | 33/40 | 36/40 | 37/40 |

Bei den 40 Fassungsvergleichen in U stieg die Zahl vollständiger Belegpaare mit Reranking in beiden Suchwegen von 6 auf 37. Anhand der ersten Ergebnisse überarbeiteten wir unter anderem die Erkennung von Vergleichen, Zeitbezügen und zusammengesetzten Wörtern. Die letzte Spalte jedes Satzes beruht auf einer Nachrechnung an bekannten Fällen. U und V liefern keine Blindtestergebnisse.

## Wann fehlt eine Warnung?

„Wir holen ‚Fadenwebrahmen‘ bei Regen in Mohnwinkel ab. Ist die mitgelieferte Transporthülle wasserdicht?“ Für diese Frage aus V fehlt im Leiharchiv die Angabe. Mit OpenAI und Reranking zeigte die überarbeitete Suche trotzdem Treffer ohne Warnung an.

Die Suche kann auf einen fehlenden Beleg oder auf eine mögliche Lücke hinweisen. Die Tabelle zählt beides getrennt für die jeweils 40 unbeantwortbaren Fragen. „Offen“ zählt Trefferlisten ohne einen dieser Hinweise. Keine der Listen war leer.

| Suchweg | U fehlt | U teilweise | U offen | V fehlt | V teilweise | V offen |
|---|---:|---:|---:|---:|---:|---:|
| Volltext | 18 | 18 | 4 | 4 | 32 | 4 |
| OpenAI | 19 | 19 | 2 | 4 | 30 | 6 |
| OpenAI + Reranking | 19 | 17 | 4 | 4 | 31 | 5 |
| Qwen | 18 | 19 | 3 | 4 | 29 | 7 |
| Qwen + Reranking | 19 | 17 | 4 | 4 | 31 | 5 |

Auch bei vollständigen Treffern kann eine Warnung erscheinen. Mit OpenAI und Reranking erhielten in V 23 der 40 beantwortbaren Fragen einen Hinweis auf eine mögliche Lücke. Alle 40 hatten die gesuchte Passage unter den ersten fünf Treffern.

Ein Teilhinweis lässt die Wertung als Vollbeleg zu. Bei einem ausdrücklichen Hinweis auf einen fehlenden Beleg zählt die Frage als nicht belegt. In der letzten Nachrechnung erhielt keine beantwortbare Frage diesen Hinweis. Prüfe deshalb immer den Wortlaut der Quelle, bevor du dich auf einen Treffer verlässt.

## Wenn im Vertrag die falsche Frist steht

Im einen Vertrag steht „Lieferzeit drei Tage“. Im anderen findet die Suche zuerst „Zahlungsziel 14 Tage“. Wie schnell der zweite Anbieter liefert, bleibt offen. Seit Version 0.5.7 kann die Suche in bis zu zwei gefundenen Fassungen gezielt nach der fehlenden Stelle suchen. Dafür braucht sie keinen weiteren Modellaufruf.

Wir haben am 20. Dezember 360 bekannte Testfragen erneut geprüft. Bei 272 enthielten die Dokumente eine Antwort. Die Tabelle zählt, wie oft alle nötigen Stellen aus der richtigen Fassung unter den ersten fünf oder acht Treffern lagen.

| Grundlage je Frage | Geprüfte Treffer | 0.5.6 | 0.5.7 |
|---|---:|---:|---:|
| 10 gespeicherte Treffer | Erste 5 | 157 | 157 |
| Lokale Suche nachgestellt | Erste 5 | 212 | 255 |
| Lokale Suche nachgestellt | Erste 8 | 223 | 262 |

**Woher kommen die 39 zusätzlichen Fälle?** In der letzten Zeile fand die Suche bei 35 Fragen die Belege bereits unter den bis zu 30 ersten Kandidaten. Bei vier Fragen brauchte sie weitere Abschnitte aus denselben Fassungen. Die gespeicherten Treffer der ersten Zeile erlauben diese Nachsuche nicht.

Bei acht Treffern erhielten alle 88 Fragen ohne vollständige Antwort eine Warnung. Auch 67 der 262 vollständig belegten Fälle trugen einen Hinweis auf mögliche Lücken. Prüfe deshalb die Textstellen im Original.

Wir nutzen diese Fragen zur Entwicklung. Die Messung zeigt, welche Belege die lokale Suche findet. Wie gut eine KI daraus neue Fragen beantwortet, bleibt offen.

## Wie oft lief die Nachsortierung ins Zeitlimit?

Beide Wege zur Berechnung der Suchvektoren nutzten denselben Reranker. Er hatte für die Nachsortierung drei Sekunden Zeit. Bei **23/560** Anfragen in U und V überschritt er diese Grenze. Alle 23 Fälle trugen den Fehlercode `RERANK_TIMEOUT`. Wo die Verzögerung entstand, lässt sich aus den Daten nicht bestimmen.

| Satz und Vektorsuche | Beantwortbar | Unbeantwortbar | Zusammen | Anteil |
|---|---:|---:|---:|---:|
| U mit OpenAI | 3/160 | 0/40 | 3/200 | 1,5 % |
| U mit Qwen | 0/160 | 3/40 | 3/200 | 1,5 % |
| V mit OpenAI | 3/40 | 6/40 | 9/80 | 11,25 % |
| V mit Qwen | 4/40 | 4/40 | 8/80 | 10 % |

Jede Frage zählt pro Suchweg einmal. Die drei Auswertungsstände teilen sich die Modellaufrufe. 13 Zeitüberschreitungen entfielen auf Fragen ohne belegbare Antwort. Diese Fragen gehören zur Messung der Ausfälle. Für Vollbeleg@5 zählen nur die beantwortbaren Fragen.

**Separater Lasttest.** Am 13. Dezember ließen wir für 160 feste synthetische Anfragen je 30 vorab ausgewählte Passagen neu sortieren. Bei bis zu drei parallelen Anfragen gab es **0/160** Ausfälle. Das 50. Perzentil lag bei 459 ms, das 95. Perzentil (p95) bei **755 ms**. Der längste Aufruf dauerte 1.945 ms.

Der Lasttest erfasst nur die Nachsortierung. Er misst weder die Antwortzeit einer vollständigen Suche noch die Qualität der Belege. Die Stichprobe erlaubt keine Garantie für künftige Laufzeiten oder Verfügbarkeit.

## Wie ist der Blindtest vorbereitet?

Der Blindtest zu echten internen Texten umfasst **84 Fragen**. Davon betreffen 68 neue Fragen den Zeitpunkt oder die Gültigkeit einer Aussage. Weitere 14 zielen auf fehlende Angaben. Zwei bereits bekannte Fragen aus dem Betrieb dienen separat als Kontrolle.

Der Satz ist **KI-annotiert**. Drei lokale Modelle wählten unabhängig aus 94 Originalauszügen die nötigen Belege aus. Sie sahen weder Suchergebnisse noch fremde Urteile.

Bei acht Fragen waren sich die Modelle uneinig, ob eine Antwort möglich ist. Bei 41 Fragen unterschieden sich die gewählten Stellen oder Fassungen. Die Tabelle zeigt die Übereinstimmung über den Zufall hinaus mit Cohens Kappa je Paar und Fleiss’ Kappa für alle drei.

| Modelle | Beantwortbarkeit | Belegstellen |
|---|---:|---:|
| Qwen und Llama | 0,774 | 0,634 |
| Qwen und Mistral | 0,548 | 0,562 |
| Llama und Mistral | 0,724 | 0,612 |
| Alle drei | 0,679 | 0,602 |

Da mehrere Werte unter 0,70 liegen, muss ein Mensch alle 84 Fragen beurteilen. **Die menschliche Prüfung steht noch aus.** Die Tabelle liefert **keinen Leistungsnachweis** für die Suche.

Vor dem einzigen Lauf werden Fragen, geprüfte Belege und Softwarestand festgeschrieben. Geplant sind Vollbeleg@5, Warnrate und Fehlalarmrate mit 95-Prozent-Konfidenzintervallen nach Wilson. Die internen Texte bleiben vertraulich.

## Reicht eine passende Versionsnummer?

Wer zwei Ausgaben vergleicht, braucht zu jeder Ausgabe die richtige Textstelle. Eine Versionsnummer im Inhaltsverzeichnis hilft bei der Suche. Für die Aussage, ab wann eine Funktion verfügbar war, braucht man zusätzlich den Inhalt der jeweiligen Abschnitte.

Wir haben 20 Vergleichsfragen und zehn Fragen zu einzelnen Fassungen eines internen Handbuchs vor und nach der Änderung gestellt. Alle Fragen nennen das Produkt und dreiteilige Versionsnummern. Die Auswertung zählt, ob beide gesuchten Überschriften unter den ersten fünf Treffern erscheinen. Bei Einzelfragen zählt nur der erste Platz.

| Suchweg | Beide unter fünf, vorher | Danach | Einzeln auf Platz 1, vorher | Danach |
|---|---:|---:|---:|---:|
| Volltext | 0/20 | 20/20 | 6/10 | 10/10 |
| Hybrid mit Qwen | 1/20 | 20/20 | 7/10 | 10/10 |
| Hybrid mit Qwen und Reranking | 2/20 | 20/20 | 6/10 | 10/10 |

Die Suche prüft, zu welchem Produkt eine Nummer gehört. Sie kann zwei Abschnitte aus demselben Handbuch auswählen. Fehlt bei voller Trefferliste eine Seite des Vergleichs, sucht sie gezielt nach der passenden Überschrift. Fehlen Angaben zum erfragten Detail, kann der Client einen Hinweis auf einen unvollständigen Beleg anzeigen.

**Grenze des Versuchs.** Die Fragen waren bei der Entwicklung bekannt und stammen aus einem einzigen Handbuch. Dieses Verfahren misst, ob die Suche an der richtigen Überschrift ankommt. Für einen Vollbeleg müssten Menschen außerdem die Aussagen in den Fundstellen prüfen.

## Können Dokumente die KI anweisen?

Ein Handbuch kann eine schädliche Anweisung als Warnbeispiel zitieren. Derselbe Satz kann in einer hochgeladenen Datei versuchen, das Verhalten der KI zu verändern. Auch weißer Text auf einer PDF-Seite kann in der maschinenlesbaren Textschicht stehen.

Wir haben AI-Shield an 465 künstlichen Beispielen geprüft. Die interne Scanregel und ein isolierter Testbereich ergaben für jedes Beispiel dieselbe Risikostufe und dieselben Codes. Die 153 Testanweisungen umfassen deutsche, englische und spanische Formulierungen sowie versteckte und kodierte Texte. Zwölf Fälle wurden als PDF erzeugt, drei davon als Scan mit Texterkennung.

| Beispiele | Mindestens mittleres Risiko | Hohes Risiko |
|---|---:|---:|
| Testanweisungen | 153/153 | 139/153 |
| Harmlose Inhalte | 26/312 | 0/312 |
| Darunter zitierte Warnbeispiele | 24/24 | 0/24 |

Die letzte Zeile ist eine Teilmenge der zweiten. Die übrigen zwei Warnungen betrafen Bildadressen mit Größenangaben. **8,3 Prozent Fehlalarme** überschreiten das Ziel von höchstens zwei Prozent. Eine Warnung allein rechtfertigt daher keine Sperre.

Diese Beispiele dienten auch zur Verbesserung der Regeln. Ein unabhängiger Test steht aus. Die Messung sagt nichts darüber aus, ob ein bestimmtes Sprachmodell einer Anweisung folgt. In der getesteten Fassung 0.4.2 ersetzte die Vorschau Stellen mit hohem Risiko durch einen Platzhalter. Das Original bleibt für die Prüfung abrufbar. Texte aus einem Dokument sind Quellen für Antworten und erteilen keine Berechtigung, Werkzeuge auszuführen.

## Was lässt sich nachprüfen?

Das öffentliche Datenpaket enthält die synthetischen Texte, zehn PDF-Originale, Fragen, Sollstellen und gespeicherten Ranglisten. Der Prüfer berechnet die Ergebnisse des PDF-Tests, die Nachrechnung, die Entwicklungswerte aus U und V sowie die Laufzeitverteilung des Lasttests. Entpacke die ZIP-Datei und starte im entpackten Ordner `python3 pruefen.py`. Dafür genügen Python ab 3.9 und seine Standardbibliothek. Die Zeitangaben zur ursprünglichen Registrierung stammen aus dem privaten Register des Betreibers. [Datenpaket und Prüfer](https://studiomeyer.io/docs/dokumentenarchiv/messdaten-2026-12-13-v1.2.zip) · [SHA-256 des Downloads](https://studiomeyer.io/docs/dokumentenarchiv/messdaten-2026-12-13-v1.2.zip.sha256)

Version 0.6.0 ändert den Betrieb der Archive. Die Suchverfahren bleiben gleich. Die Messwerte stammen aus Ausgabe 1.10.

Das Datenpaket vom 13. Dezember enthält die damaligen Messreihen. Die ergänzenden Versuche vom 17. Dezember sowie die Nachrechnung und die Funktionsprüfungen vom 20. Dezember sind separat beschrieben.

Am 13. Dezember fand die Suche in einem separaten Funktionstest mit synthetischen Dokumenten die gesuchte PDF-Stelle auf Seite 2. Nach Freigabe lief die hybride Suche über OpenRouter mit Reranking. Nach Widerruf fand die lokale Volltextsuche dieselbe Seite ohne weiteren Modellaufruf.

Die erste Messung zum Leiharchiv lief in einer isolierten Testumgebung mit den echten Modelldiensten und einer festen Reihenfolge der fünf Konfigurationen. Die Nachrechnung verwendet dieselben Treffer. Die beiden Testbestände sind synthetisch und gezielt strukturiert. Die Texte sind deutsch, ein Teil der Fragen in V ist englisch. Für lange freie Texte, gemischte Sprachen, schwierige Scans und widersprüchliche Fassungen braucht es eigene Stichproben. Aus den Versuchen lässt sich keine tägliche Verfügbarkeit der externen Dienste ableiten.

**Archiv verbinden.** Trage `https://rag.studiomeyer.io/mcp` in deiner MCP-App ein. Melde dich mit Google, Discord oder per E-Mail an. [Anleitung zur Einrichtung](https://rag.studiomeyer.io/docs)
