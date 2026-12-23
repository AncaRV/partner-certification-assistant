# Scenario quiz

Five scenario questions, one point each. Pass mark: 80% (4 of 5). Correct answers are in **bold**.

**Q1. A customer's workflow fails silently at night. What do you set up first?**
- A) Add more nodes
- **B) An Error Trigger workflow that notifies the owner**
- C) Run it manually every morning
- D) Increase the schedule interval

*Why:* silent failures are the real problem. An error workflow makes every failure visible to the owner.

**Q2. A partner hardcodes an API key in a Code node. What do you advise?**
- A) It is fine if the workflow is private
- B) Put it in a Sticky Note
- C) Encode it in base64
- **D) Store it as a Credential and reference it**

*Why:* credentials are encrypted and not exported with the workflow JSON. Base64 is not encryption.

**Q3. A customer must process 10,000 sheet rows without hitting API rate limits. What do you build?**
- **A) Loop Over Items in batches with a Wait node**
- B) One HTTP call with all rows
- C) Duplicate the workflow
- D) Use a Manual Trigger

*Why:* batching plus a pause keeps requests under the rate limit.

**Q4. An AI step sometimes returns wrong categories. What do you do before go-live?**
- A) Ship it and fix later
- B) Only switch to a bigger model
- **C) Add clear definitions, lower the temperature and send low-confidence results to human review**
- D) Remove the AI step

*Why:* clearer instructions and lower temperature reduce errors, and human review catches what is left.

**Q5. A customer wants the same classification logic in 5 workflows. What do you recommend?**
- A) Copy the nodes into each workflow
- **B) A sub-workflow called with Execute Workflow**
- C) One giant workflow
- D) A webhook that calls itself

*Why:* one sub-workflow means one place to maintain the logic. This project uses the same pattern for certification.

## Answer key

`Q1 B · Q2 D · Q3 A · Q4 C · Q5 B`
