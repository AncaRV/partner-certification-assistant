# Dashboard formulas (Google Sheets, tab "Dashboard")

Metric names in column A, formulas in column B, starting in row 1. Rates are formatted as percentages.

| Row | Metric | Formula |
|-----|--------|---------|
| 1 | Candidates enrolled | `=COUNTA(Candidates!A2:A)` |
| 2 | Quiz pass rate | `=IFERROR(COUNTIF(Candidates!G2:G,"Yes")/COUNTA(Candidates!F2:F),0)` |
| 3 | Practical pass rate | `=IFERROR(COUNTIF(Candidates!I2:I,"Pass")/COUNTA(Candidates!I2:I),0)` |
| 4 | Certified | `=COUNTIF(Candidates!J2:J,"Yes")` |
| 5 | Certification rate | `=IFERROR(B4/B1,0)` |
| 6 | Average days to certify | `=IFERROR(AVERAGE(Candidates!L2:L),"")` |
| 7 | Q1 % correct | `=IFERROR(AVERAGE('Quiz Results'!C2:C),"")` |
| 8 | Q2 % correct | `=IFERROR(AVERAGE('Quiz Results'!D2:D),"")` |
| 9 | Q3 % correct | `=IFERROR(AVERAGE('Quiz Results'!E2:E),"")` |
| 10 | Q4 % correct | `=IFERROR(AVERAGE('Quiz Results'!F2:F),"")` |
| 11 | Q5 % correct | `=IFERROR(AVERAGE('Quiz Results'!G2:G),"")` |
| 12 | Most missed question | `=LEFT(INDEX(A7:A11, MATCH(MIN(B7:B11), B7:B11, 0)), 2)` |
