# Partner Certification Assistant (n8n)

A working prototype of a **partner certification program** built in n8n. Partners enrol, follow a self-service learning path, take a scenario quiz, and submit a real workflow they built. An AI grader scores the workflow against a written rubric, borderline cases go to a human for approval, and a dashboard shows readiness metrics so the enablement team knows what to improve in the training.

> Built as a portfolio project to explore how practical, role-based assessment could work for a partner ecosystem.

## The problem

Partner and customer enablement often stops at "watched the course". That does not tell you whether someone can actually build a production-ready workflow. This prototype tests both **knowledge** (scenario quiz) and **practice** (a real workflow, graded against a rubric), keeps a human in the loop for borderline cases, and measures where people struggle.

## How it works

```
Enrolment form ──► Candidates sheet ──► Welcome email with learning path
                                             │
              ┌──────────────────────────────┴──────────────────────────────┐
              ▼                                                             ▼
        Scenario quiz                                              Practical exercise
   Code node scores answers                               Partner uploads a workflow (.json)
   (pass mark 80%)                                        AI grades it against a 5-criterion rubric
              │                                           Total ≥ 7 Pass · 5–6 human review · ≤ 4 Fail
              │                                                             │
              └──────────────► Certification sub-workflow ◄─────────────────┘
                               Both passed? → mark certified, days to certify, certificate email
                               Not yet?     → status email with what is still missing
```

| # | Workflow | What it does |
|---|----------|--------------|
| 1 | **Enrollment** | n8n Form → looks up the partner → Google Sheets (Append or Update on Email, keeping the original enrolment date) → Gmail welcome email with the learning path |
| 2 | **Quiz** | n8n Form with 5 scenario questions → looks up the partner → stops if the quiz is already passed or all 3 attempts are used → Code node scoring → logs every answer → updates candidate and attempt count → result email with attempts left → calls workflow 4 |
| 3 | **Practical** | n8n Form with file upload → Extract from File → Information Extractor (OpenAI, temperature 0) grades against the rubric → total calculated in n8n → Switch Pass / Review / Fail → Gmail *Send and Wait for Approval* for borderline scores → updates candidate → feedback email → calls workflow 4 |
| 4 | **Certification** (sub-workflow) | Called by workflows 2 and 3 → reads the candidate → certifies only if both parts are passed and not already certified → certificate email, or a status email listing what is still missing |
| – | **Error alert** | Error Trigger → Gmail. Set as the error workflow for all four workflows |

## Design decisions

- **The AI scores, n8n decides.** The model returns a score and a reason per criterion. The total and the pass/fail logic are calculated in n8n, because models are unreliable at arithmetic and the pass rule must be deterministic.
- **Human in the loop for borderline cases.** Scores of 5–6 are sent to a reviewer with the AI's scores and reasons. The reviewer clicks Pass or Fail in the email.
- **Conservative grading.** The grading prompt tells the model to judge only what is in the JSON and to give the lower score when unsure.
- **One certification check, reused.** Certification logic lives in a sub-workflow called from two places, so it is written once (this is also question 5 of the quiz).
- **No duplicate certificates.** The certification check skips candidates who are already certified.
- **Limited attempts.** Partners get 3 quiz attempts, so the quiz cannot be passed by guessing. A partner who has already passed is not re-tested, so a later attempt cannot overwrite a pass.
- **Original enrolment date kept.** If a partner enrols again, the first enrolment date is kept, so *days to certify* stays accurate.
- **Retries on Google Sheets.** Sheet writes use Retry On Fail, because the Google Sheets API can briefly reject requests when its per-minute quota is reached.
- **Every answer is logged.** Quiz answers are stored per question, so the dashboard can show which question people miss most often.
- **Links in variables.** Form links are stored as n8n variables (`$vars.QUIZ_LINK`, `$vars.PRACTICAL_LINK`), not hardcoded in emails.

## Assessment

- [`assessment/rubric.md`](assessment/rubric.md): 5 criteria, 0–2 points each
- [`assessment/quiz.md`](assessment/quiz.md): 5 scenario questions with answers and the reasoning behind them
- [`assessment/grading-prompt.md`](assessment/grading-prompt.md): system prompt, input text and output schema for the AI grader
- [`assessment/score-quiz.js`](assessment/score-quiz.js): Code node that scores the quiz

## Readiness dashboard

A Google Sheets tab calculates: candidates enrolled, quiz pass rate, practical pass rate, certified, certification rate, average days to certify, % correct per question and the most missed question. Formulas are in [`assessment/dashboard-formulas.md`](assessment/dashboard-formulas.md).

![Dashboard](screenshots/dashboard.png)

## Screenshots

| | |
|---|---|
| ![Practical workflow](screenshots/workflow-3-practical.png) | ![Review email](screenshots/review-email.png) |
| Practical workflow with AI grading and human review | Reviewer email with AI scores and Pass / Fail buttons |

## How to run it

1. Create a Google Sheet with three tabs:
   - **Candidates:** Email, Name, Company, Role, Enrolled At, Quiz Score, Quiz Passed, Practical Score, Practical Result, Certified, Certified At, Days To Certify, Quiz Attempts
   - **Quiz Results:** Email, Submitted At, Q1, Q2, Q3, Q4, Q5, Score, Passed
   - **Dashboard:** see `assessment/dashboard-formulas.md`
2. Import the JSON files from `workflows/` into n8n.
3. Connect your own Google Sheets, Gmail and OpenAI credentials, and select your sheet in each Google Sheets node.
4. Create two n8n variables, `QUIZ_LINK` and `PRACTICAL_LINK`, with the production URLs of the quiz and practical forms.
5. Replace `enablement@example.com` with the reviewer's address in the review and error emails.
6. In workflows 2 and 3, point the *Execute Workflow* node to your copy of workflow 4.
7. Set the error alert workflow as the error workflow in each workflow's settings, then publish everything.

## What I would add next

- Different rubrics and quizzes per role (consultant, forward deployed engineer, solutions partner)
- A waiting period between quiz attempts
- Recertification reminders when a certification is about to expire
- Calibration: compare AI scores with human reviewer decisions over time and adjust the rubric
- Integration with an LMS for course completion

## Tech

n8n (Form Trigger, Code, Extract from File, Information Extractor, Switch, IF, Edit Fields, Execute Workflow, Error Trigger, Gmail Send and Wait), OpenAI gpt-4o-mini, Google Sheets, Gmail.

---

Built by [Anca Vîrcolici](https://www.linkedin.com/in/anca-v%C3%AErcolici-9753061a3/). See also my other n8n project: [Company Brain: AI knowledge index](https://github.com/AncaRV/company-brain-knowledge-index).
