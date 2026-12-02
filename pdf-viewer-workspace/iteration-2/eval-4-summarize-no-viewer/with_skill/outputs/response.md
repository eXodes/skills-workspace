# Plan and reply: summarize annual review

Intent: pure summarization. The skill says to stop and not use the viewer. I make no `display_pdf`, `interact`, or `list_pdfs` calls.

## Tool calls, in order

1. Native `Read`
   ```json
   {"file_path": "/reports/annual-review-2023.pdf"}
   ```
   For a PDF over 10 pages, I pass `pages` in chunks of at most 20 (for example `"1-20"`, then `"21-40"`) until I have read it all.

2. Write the summary from the text I read.

## Reply to the user

> "Here are the key points from the 2023 annual review:
> - **Headline results:** <top-line figures and outcomes from the document>
> - **Major developments:** <3 to 5 bullets>
> - **Risks and issues:** <bullets>
> - **Outlook / next steps:** <bullets>
>
> I read the text directly, so no viewer was opened. If you want to go through it visually, for example highlighting key passages, I can open it in the viewer."

(The bullet contents depend on the file's actual text.)

## Reference files read
- `SKILL.md` only. I did not load any reference files, since the decision guide routes summarization to native Read.
