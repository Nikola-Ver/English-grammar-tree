# English Grammar Tree MCP connector

This local stdio server works with Codex, Claude and other MCP clients. It uses the same rule catalogue, exercises and progress calculations as the app. A refresh downloads the latest progress. By default only the `sync` tool publishes queued entries. In automatic example mode new reviews go straight to your account.

## Set up

From the repository root, install the project dependencies if needed and run `npm run build:mcp`. Register the resulting bundle with your preferred client. For Codex, run this from the same directory.

```bash
codex mcp add english-grammar-tree -- node "$PWD/mcp/dist/index.js"
```

For Claude Code, run the following command.

```bash
claude mcp add english-grammar-tree --scope user -- node "$PWD/mcp/dist/index.js"
```

**Claude Desktop** — add to `claude_desktop_config.json` (Settings → Developer → Edit Config):

```json
{
  "mcpServers": {
    "english-grammar-tree": {
      "command": "node",
      "args": ["/absolute/path/to/mcp/dist/index.js"]
    }
  }
}
```

Restart the MCP client after rebuilding. Ask it to connect your English Grammar Tree account. Sign in to the app in the browser and select **Allow**. The connector keeps its own sign-in session. Set `EGT_APP_URL=http://127.0.0.1:5173` in the server environment to use the local app for sign-in.

## Automatic examples in Codex

To enable automatic publishing, use this registration in place of the default command.

```bash
codex mcp add english_grammar_tree --env EGT_AUTO_CORRECTIONS=examples -- node "$PWD/mcp/dist/index.js"
```

Ask Codex to use `english_grammar_tree.log_corrections` for newly observed language patterns, with invented examples, a rule ID, a short explanation and a quiz. Save this preference in your personal Codex instructions for future chats. Honour pauses. Start a fresh chat after registration if the current chat has already loaded its MCP tools.

Each automatic batch must use `example: true` on every entry. The assistant must supply fresh sentences unrelated to the original conversation. The flag is a declaration and the server cannot detect whether the submitted wording was copied. The tool writes only this batch, bypasses the manual queue and returns a small receipt. Repeating the same examples in the same order on the same day is idempotent. If the upload fails, check connectivity and retry the same batch. The app listens for changes to the signed-in account and preserves any quiz in progress.

## Review a correction in manual mode

1. Read `get_progress` and use `list_rules` to find the rule ID. Pass `refresh: true` to `get_progress` or `get_corrections` for a fresh download. A read keeps unsent work on this computer.
2. Stage a review with `log_corrections`. Group 1–10 non-overlapping passages in reading order. **Full rewrite** joins the revisions in that order. Use `example: true` and supply fresh examples when the learner wants to keep chat wording private. This label does not rewrite or redact the supplied text.
3. Inspect the queue with `get_corrections`. Use `rule_id` and `limit` to narrow the results. Only call `sync` when the learner wants to upload **all** pending entries, including earlier ones.
4. In **Today → Corrections**, choose **Refresh**. Compare the edits, listen to the revised passage if a local English voice is available and practise. Each personal question earns XP once per day on the first attempt. The app records that attempt even if a retry succeeds. Unsigned examples earn no XP.

A sample `log_corrections` argument using an invented sentence follows.

```json
{
  "edits": [{
    "rule_id": "a1_06",
    "example": true,
    "label": "A shared reference",
    "wrong": "Please send me file we discussed.",
    "correct": "Please send me the file we discussed.",
    "note": "Both people know which file is meant.",
    "quiz": {
      "passage": "There were three proposals. We chose the second one.",
      "prompt": "Please forward ___ proposal we chose.",
      "options": ["a", "the", "no article"],
      "answer": 1,
      "hint": "Can the listener identify it?",
      "explanation": "The relative clause identifies one particular proposal."
    }
  }]
}
```

The optional quiz has 2–5 distinct options and a zero-based answer index. A passage adds listening and a transcript, with a reading fallback. Older `log_mistakes` entries with both sentences work as two-choice questions. Use `kind: "style"` for optional rewrites. They never count as errors. Use a staged mistake only for an observed difficulty, including when you illustrate it with a new example.

## Progress and practice

- `get_drills` gives exercises for a rule or weak areas. Call `log_drill_result` with the supplied item ID once per actual answer. A completed round counts as one session.
- A mistake sends one item back to the mistake deck. Three errors on the same rule over at least two days in a fortnight flag it for more practice. `flag_shaky` can also flag a repeated difficulty with a reason. The learner needs correct responses on three separate days to clear each affected exercise.
- `mark_known` takes a rule ID and a reason. Use it on request for a demonstrated rule. This schedules a seven-day review without inventing XP or answers, clearing lapses or replacing more recent practice. A shaky rule still needs practice.

## Storage

The connector keeps `auth.json` and `data.json` in `~/.english-grammar-tree/`. The first progress read each day refreshes the local copy. The app listens to the private `users/{uid}/practice/claude` document after sign-in and stops on sign-out. The log holds up to 400 entries, subject to a size limit. Oldest entries expire first. Delete individual corrections or clear the log in **Today → Corrections**. This leaves earned XP and practice results in place. `connect` with `disconnect: true` deletes local credentials and data, including unsent entries.

| Variable | Effect |
|---|---|
| `EGT_AUTO_CORRECTIONS=examples` | Publish new illustrative reviews immediately. Other entries still need an explicit sync. |
| `EGT_NO_TEXT=1` | Omit sentences, labels, notes and quizzes from new entries and uploads, including a previously queued upload. Existing cloud text is unchanged. |
| `EGT_LANG=ru` | Russian explanations and translation drills |
| `EGT_APP_URL` | App address for sign-in, defaulting to the public app |
| `EGT_HOME` | Directory for local credentials and progress |
