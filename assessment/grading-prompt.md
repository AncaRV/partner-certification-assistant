# AI grading setup

Node: **Information Extractor** with an **OpenAI Chat Model** (gpt-4o-mini, temperature 0).

## System prompt

```
You grade n8n workflows for a partner certification. Score each criterion 0, 1 or 2.
Trigger: 2 if the trigger fits the described use case, 1 if it works but is not ideal, 0 if missing or wrong.
Error handling: 2 if there is an error workflow or a clear error branch, 1 if only Retry On Fail or Continue On Fail, 0 if none.
Credentials: 2 if the workflow uses n8n Credentials, 0 if any API key, token or password is written in parameters, headers or code.
Readability: 2 if nodes have clear names and sticky notes explain the logic, 1 if some names are clear, 0 if default names only.
Data validation: 2 if a Filter or IF checks data before writing or sending it, 1 if some checks, 0 if none.
Base every score only on what is in the JSON. If you are unsure, give the lower score and explain why in the reason.
```

## Input text

```
Evaluate this n8n workflow against the rubric.

What the partner says it does: {{ $('Practical form').item.json['Short description'] }}

Workflow JSON:
{{ JSON.stringify($json.data) }}
```

## Output schema (generated from this example)

```json
{
  "trigger": { "score": 2, "reason": "why" },
  "error_handling": { "score": 1, "reason": "why" },
  "credentials": { "score": 2, "reason": "why" },
  "readability": { "score": 1, "reason": "why" },
  "data_validation": { "score": 0, "reason": "why" },
  "feedback": "Two or three sentences of feedback for the partner"
}
```

## Total (calculated in an Edit Fields node, not by the AI)

```
{{ $json.output.trigger.score + $json.output.error_handling.score + $json.output.credentials.score + $json.output.readability.score + $json.output.data_validation.score }}
```
