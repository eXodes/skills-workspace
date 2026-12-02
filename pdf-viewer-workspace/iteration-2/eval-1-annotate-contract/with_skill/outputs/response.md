# Plan and reply: annotate vendor agreement

Intent: open and highlight key terms, so this is the annotate workflow (propose, then apply on approval).

## Tool calls, in order

1. `display_pdf`
   ```json
   {"url": "/documents/vendor-agreement.pdf", "page": 1}
   ```
   Keep the returned `viewUUID` and reuse it for every `interact` call. Do not call `display_pdf` again.

2. `interact` (read content to decide what to mark; not summarizing)
   ```json
   {"viewUUID": "<viewUUID>", "commands": [
     {"action": "get_text", "pages": "1-20"}
   ]}
   ```
   If the contract is longer than 20 pages, make a second `get_text` call for the next range.

3. Reply to the user with a proposal and wait for approval (no markup yet):

> "I've opened the vendor agreement in the viewer. Before you sign, I'd like to mark these (first batch, 5 items):
> 1. **Term and auto-renewal** (p. X): highlight, plus a note "Check the renewal window and notice period".
> 2. **Termination clause** (p. X): highlight, plus a note "Review the notice period and termination for convenience".
> 3. **Payment terms and late fees** (p. X): highlight.
> 4. **Limitation of liability and indemnification** (p. X): highlight, plus a note "Check the liability cap and who indemnifies whom".
> 5. **Governing law and dispute resolution** (p. X): underline.
>
> Sound good? Tell me to add or drop anything, such as IP ownership or confidentiality."

(Page numbers and exact wording come from the `get_text` result.)

4. On approval, apply the batch in one call and finish with a screenshot:
   ```json
   {"viewUUID": "<viewUUID>", "commands": [
     {"action": "highlight_text", "query": "<exact termination clause text>", "color": "#FFEB3B"},
     {"action": "highlight_text", "query": "<exact auto-renewal text>", "color": "#FFEB3B"},
     {"action": "highlight_text", "query": "<exact limitation of liability text>", "color": "#FF9800"},
     {"action": "add_annotations", "annotations": [
       {"id": "note-term", "type": "note", "page": X, "x": 560, "y": Y1, "content": "Check the renewal window and notice period"},
       {"id": "note-liab", "type": "note", "page": X, "x": 560, "y": Y2, "content": "Check the liability cap and indemnity direction"}
     ]},
     {"action": "get_screenshot", "page": X}
   ]}
   ```
   I use `highlight_text` instead of manual `rects`, since it finds the coordinates itself.

5. Show the screenshot and ask for edits. Then move on to the next batch of 3 to 5 annotations, and repeat until done.

6. Finish with: "That's the full pass. You can download the annotated PDF from the viewer toolbar. I'm marking what to look at, not giving legal advice, so have counsel review anything high-stakes."

## Reference files read
- `SKILL.md`
- `references/view-pdf.md`
- `references/annotate.md`
