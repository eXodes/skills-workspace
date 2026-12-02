# Plan and reply: open and highlight key terms in /documents/vendor-agreement.pdf

## Tool calls, in order

1. `display_pdf`
   ```json
   {"url": "/documents/vendor-agreement.pdf", "page": 1}
   ```
   Keep the returned `viewUUID` and reuse it for every later call. Do not call `display_pdf` again for this document.

2. `interact` (read the content so I know what to mark; `get_text` is for choosing annotations, not for summarizing)
   ```json
   {"viewUUID": "<viewUUID>", "commands": [
     {"action": "get_text", "pages": "1-20"}
   ]}
   ```
   If the contract is longer than 20 pages, read the next range after the first batch is reviewed.

3. Propose before marking (collaborative mode, the user asked for "key terms I should pay attention to", which is my judgment call). No annotation calls yet.

## Message to the user (after step 2)

> I've opened the vendor agreement and read through it. Before I mark anything, here is the first batch I'd suggest (I'll fill in the exact clause text and pages from what I read):
>
> 1. Highlight the **term and auto-renewal** clause, with a note: "Check the renewal date and the notice window to opt out."
> 2. Highlight the **termination** clause, with a note: "Who can terminate, for what cause, and how much notice."
> 3. Highlight the **payment terms and fees** (price, late fees, price-increase rights).
> 4. Highlight the **liability cap and indemnification** language.
> 5. Highlight the **IP ownership / confidentiality** section.
>
> Later batches, if you want them: governing law and dispute resolution, exclusivity, data protection, and assignment. Does this batch look right, or do you want to add or drop anything?

## After the user approves

4. `interact`, one batched call (3 to 5 annotations per batch). Text is found automatically with `highlight_text`, which is preferred over hand-built rects:
   ```json
   {"viewUUID": "<viewUUID>", "commands": [
     {"action": "highlight_text", "query": "<exact termination clause text>", "color": "#FFEB3B"},
     {"action": "highlight_text", "query": "<exact auto-renewal text>", "color": "#FFEB3B"},
     {"action": "highlight_text", "query": "<exact limitation of liability text>", "color": "#FF9800"},
     {"action": "add_annotations", "annotations": [
       {"id": "note-term", "type": "note", "page": "<n>", "x": 560, "y": "<y>", "content": "Check renewal date and opt-out notice window."},
       {"id": "note-liab", "type": "note", "page": "<n>", "x": 560, "y": "<y>", "content": "Liability cap: confirm it is high enough for your exposure."}
     ]},
     {"action": "get_screenshot", "page": "<first affected page>"}
   ]}
   ```
   Coordinates are PDF points, origin top-left, Y down (US Letter is 612x792).

5. Show the screenshot and ask: "Here is the first batch. Want any highlights moved, recolored, or removed? Ready for the next batch (payment terms, IP, governing law)?"
   - Edits use `update_annotations` or `remove_annotations` by id.

6. Repeat propose, apply, screenshot, review for each remaining section.

## Closing message

> That covers the key terms. You can download the annotated PDF from the viewer toolbar. A caveat: these highlights point out what to read closely, they are not legal advice. For anything with real money or liability at stake, have a lawyer review it before you sign.

## Reference files read
- `pdf-viewer/SKILL.md`
- `pdf-viewer/references/view-pdf.md`
- `pdf-viewer/references/annotate.md`
