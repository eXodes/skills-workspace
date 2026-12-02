# Response

## Tool calls (in order)

1. `Read(file_path="/reports/annual-review-2023.pdf")`. For a long report, read the first pages to get the structure, then continue with `pages="6-15"`, `"16-25"` and so on until done (max 20 pages per call).
2. Fallback if Read fails: `Bash(command="pdftotext -layout /reports/annual-review-2023.pdf -")`.
3. If no text comes back, report that it is likely a scanned PDF and ask the user for a text version or OCR.

No viewer needed, since the task is only summarising.

## Reply to the user

Summary of the 2023 annual review:

**Headline**
- One or two sentences on the year's overall result.

**Key points**
- Financial or performance figures (revenue, growth, margins), with the numbers as stated.
- Major achievements and milestones.
- Challenges and risks.
- Strategy and priorities for next year.

**Numbers worth noting**
- The three or four figures that matter most, with page references.

I will report only what the document says, flag anything unclear, and give page numbers so you can check the source. I can go deeper on any section, or give a one-paragraph version.
