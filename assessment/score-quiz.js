// n8n Code node "Score quiz" (Run Once for All Items, JavaScript)
// Each quiz field label starts with "Q1.", "Q2." ... and each option starts with its letter, e.g. "B) ..."

const key = { Q1: 'B', Q2: 'D', Q3: 'A', Q4: 'C', Q5: 'B' };

const answers = $input.first().json;
const result = { Email: answers.Email, 'Submitted At': new Date().toISOString() };
let correct = 0;

for (const q of Object.keys(key)) {
  const field = Object.keys(answers).find(k => k.startsWith(q + '.'));
  const chosen = String(answers[field] || '').trim().charAt(0);
  const ok = chosen === key[q] ? 1 : 0;
  result[q] = ok;
  correct += ok;
}

result.Score = Math.round((correct / 5) * 100);
result.Passed = result.Score >= 80 ? 'Yes' : 'No';

return [{ json: result }];
