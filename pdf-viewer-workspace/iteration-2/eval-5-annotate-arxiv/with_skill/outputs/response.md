# Plan and reply: annotate arXiv paper

Intent: walk through a paper and annotate methodology and results with analysis notes. This is the annotate workflow. The user asked for specific sections, but the notes are my own analysis, so I propose first and apply on approval.

## Tool calls, in order

1. `display_pdf` (the `/abs/` URL auto-converts to the PDF)
   ```json
   {"url": "https://arxiv.org/abs/2401.01234", "page": 1}
   ```
   Keep `viewUUID`. Call it once only.

2. `interact`: read the paper to find the sections
   ```json
   {"viewUUID": "<viewUUID>", "commands": [
     {"action": "get_text", "pages": "1-20"}
   ]}
   ```
   (Maximum 20 pages per call; if the paper is longer, a second call covers the rest.) I use this to find the page ranges for Methodology and Results.

3. Reply with a short walkthrough and a proposal, then wait:

> "I've opened the paper. Quick walkthrough: <2 to 3 sentences on the problem and approach, from what I read>. Methodology is on pp. X-Y and Results on pp. Z-W.
>
> Proposed first batch, Methodology (4 annotations):
> 1. Highlight the core method description (p. X) with a note: "<analysis, e.g. key assumption or design choice>".
> 2. Highlight the dataset and setup details (p. X) with a note on whether they allow reproduction.
> 3. Underline the stated limitations or assumptions.
> 4. Note on the evaluation protocol.
>
> Results comes next, after you've reviewed this batch. OK to go ahead?"

4. On approval, apply the batch with a screenshot:
   ```json
   {"viewUUID": "<viewUUID>", "commands": [
     {"action": "highlight_text", "query": "<exact method sentence>", "color": "#FFEB3B"},
     {"action": "highlight_text", "query": "<exact dataset sentence>", "color": "#FFEB3B"},
     {"action": "add_annotations", "annotations": [
       {"id": "m-note1", "type": "note", "page": X, "x": 560, "y": Y1, "content": "<analysis note>"},
       {"id": "m-note2", "type": "note", "page": X, "x": 560, "y": Y2, "content": "<analysis note>"}
     ]},
     {"action": "get_screenshot", "page": X}
   ]}
   ```

5. Show the screenshot, ask for edits, then repeat the same propose, apply, review cycle for Results. Notes there cover the main numbers, comparison to baselines, and whether the claims follow from the evidence (for example missing error bars or ablations).

6. Finish: "Both sections are annotated. You can download the annotated PDF from the viewer toolbar."

## Reference files read
- `SKILL.md`
- `references/view-pdf.md`
- `references/annotate.md`
