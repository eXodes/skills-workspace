# Plan and reply: summarize /reports/annual-review-2023.pdf

## Decision
The request is pure summarization of a PDF. The skill says to stop and use the native Read tool, not the viewer. So:

- No `list_pdfs`, `display_pdf` or `interact` calls.
- No viewer is opened.

## Tool calls, in order

1. Native `Read`:
   ```json
   {"file_path": "/reports/annual-review-2023.pdf"}
   ```
   If the report is over 10 pages, read it in chunks with the `pages` parameter (for example `"1-10"`, then `"11-20"`, and so on, at most 20 pages per request), then combine the notes.

2. Write the summary from the text only.

## Reply to the user (shape)

> **Annual Review 2023: key points**
> - **Headline results:** [main figures and outcomes from the report]
> - **Highlights:** [top 3 to 5 achievements or changes]
> - **Challenges and risks:** [what went wrong or is still open]
> - **Outlook / next steps:** [priorities for next year]
>
> I read the PDF directly rather than opening it in the viewer, since you only wanted the key points. If you want to go through it visually, I can open it and highlight these sections for you.

The summary content is filled from what Read returns. If Read cannot find or open the file, I say so plainly and ask the user to check the path, and I do not invent content.

## Reference files read
- `pdf-viewer/SKILL.md` (the decision table says to stop for summarization)
- `pdf-viewer/references/view-pdf.md` (read as the core reference; it confirms summarization goes to native Read)
