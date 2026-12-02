# Plan and reply: walk through arXiv 2401.01234 and annotate methodology and results

## Tool calls, in order

1. `display_pdf`. The `/abs/` URL is auto-converted to the PDF, so I pass it as the user gave it:
   ```json
   {"url": "https://arxiv.org/abs/2401.01234", "page": 1}
   ```
   If the server refuses the abstract page, retry once with `https://arxiv.org/pdf/2401.01234`. Keep `viewUUID` and reuse it for all later calls.

2. `interact`, to read the paper so I can find the sections (max 20 pages per call):
   ```json
   {"viewUUID": "<viewUUID>", "commands": [
     {"action": "get_text", "pages": "1-20"}
   ]}
   ```
   Locate the Methodology / Methods section and the Results section and their page numbers. Read further ranges if the paper is longer.

3. Walk the user through the paper in chat, then propose annotations. No marking yet.

## Message to the user (after step 2)

> I've opened the paper in the viewer and read it. Quick walkthrough: [2 to 4 sentences on the problem, approach, and main finding].
>
> For the annotations you asked for, here is the first batch, on **Methodology** (page [n]):
> 1. Highlight the core method description, with a note: "[my analysis, for example what the approach assumes]".
> 2. Highlight the dataset / experimental setup, with a note on how well it supports the claims.
> 3. Underline [the key hyperparameter or design choice], with a note on possible limitations.
>
> Then, as the next batch, **Results** (page [n]): highlight the headline numbers, with notes on baselines, statistical significance, and whether the claims match the data.
>
> Do you want this batch applied as is, or changed first?

## After approval (per section)

4. `interact`, one batch per section (3 to 5 annotations):
   ```json
   {"viewUUID": "<viewUUID>", "commands": [
     {"action": "highlight_text", "query": "<exact method sentence>", "color": "#FFEB3B"},
     {"action": "highlight_text", "query": "<exact setup sentence>", "color": "#FFEB3B"},
     {"action": "add_annotations", "annotations": [
       {"id": "meth-1", "type": "note", "page": "<n>", "x": 560, "y": "<y>", "content": "<analysis note>"},
       {"id": "meth-2", "type": "note", "page": "<n>", "x": 560, "y": "<y>", "content": "<analysis note>"}
     ]},
     {"action": "get_screenshot", "page": "<n>"}
   ]}
   ```
   `highlight_text` finds coordinates itself. Manual notes use PDF points with a top-left origin.

5. Show the screenshot and ask for edits (`update_annotations` / `remove_annotations` by id). Then do the Results batch the same way.

## Closing message

> Methodology and Results are annotated. You can download the annotated PDF from the viewer toolbar. Want me to do the same for the limitations or conclusion?

## Reference files read
- `pdf-viewer/SKILL.md`
- `pdf-viewer/references/view-pdf.md`
- `pdf-viewer/references/annotate.md`
- `pdf-viewer/references/open.md` (for the academic-paper walkthrough and arXiv source handling)
