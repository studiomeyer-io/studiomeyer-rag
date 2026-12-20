# Check a quotation across two versions

This example uses a fictional library. It creates one text document and a second version in your archive. Skip the writing steps if you only have read access.

## 1. Check the connection

> Ask StudioMeyer RAG for the tools available in this archive. Tell me whether I can save a document and whether there is an active slot available.

The assistant can call `rag_guide` with the topic `tools` and check `workspace_usage`. The client configurations for [Cursor](cursor.json) and [VS Code](vscode.json) contain only the server address and connection settings. Your browser handles sign-in.

## 2. Add a short policy

> Save a new document titled “Cedar Library hours” with this exact text. “The reading room closes at 18:00 on Fridays. Books are due after 14 days.” Keep the document ID for the next step.

After saving, check `status` with the document ID. Wait for `searchReady` and confirm that the current revision is searchable.

## 3. Change one detail

> Update that same document to say “The reading room closes at 20:00 on Fridays. Books are due after 14 days.” Give “Extended Friday hours” as the reason. Keep the earlier version.

The client reads the current state and calls `revise_report` with the expected revision and state version. Confirm the new version is searchable before comparing. If someone else changed it first, inspect their edit before retrying.

## 4. Check the evidence

> Compare both versions. Which rule changed? Quote the sentence from each version with its revision and passage ID. Does either version say when the library opens on Saturday?

The closing time changed from **18:00 to 20:00**. The borrowing period stayed at 14 days. Both versions leave Saturday opening hours unspecified.

To check the citations, the client can send these MCP tool calls over the authenticated connection. The first call is read-only.

```json
{
  "name": "search",
  "arguments": {
    "query": "reading room closes on Fridays",
    "includeHistory": true,
    "limit": 5
  }
}
```

Replace the placeholder below with the exact `passageId` from a match. Repeat for the other revision. Keep both citations with the comparison.

```json
{
  "name": "fetch",
  "arguments": {
    "passageId": "<passageId from search>"
  }
}
```

If only one revision is found, the comparison is incomplete. Ask the assistant to say which version it could verify.

## 5. Optional cleanup

> Archive just the “Cedar Library hours” document we created in this exercise. Show me the selected document before making the change.

Archiving frees the active slot and keeps both revisions in storage. You can restore the document when a slot is available.
