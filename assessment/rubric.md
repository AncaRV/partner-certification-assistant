# Practical exercise rubric

Each criterion is scored 0, 1 or 2. Maximum total: 10.

| Criterion | 0 points | 1 point | 2 points |
|-----------|----------|---------|----------|
| **Trigger** | Missing or wrong for the use case | Works, but not the best choice | Fits the use case |
| **Error handling** | None | Retry On Fail or Continue On Fail only | Error workflow or a clear error branch |
| **Credentials** | API keys, tokens or passwords written in nodes or code | – | Uses n8n Credentials |
| **Readability** | Default node names only (e.g. HTTP Request1) | Some clear names | Clear names and sticky notes explaining the logic |
| **Data validation** | Writes or sends data without checks | Some checks | Filter or IF checks data before writing or sending |

## Pass rule

| Total | Result |
|-------|--------|
| 7–10 | Pass |
| 5–6 | Borderline: sent to a human reviewer, who decides Pass or Fail |
| 0–4 | Fail, with feedback |

The total is calculated in n8n from the individual scores, not by the AI.
