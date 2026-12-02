# Plan and reply: sign NDA

Intent: sign. Both the image path (`~/Desktop/signature.png`) and the page (4) are given, so I only need the position on the page, unless a signature field is found.

## Tool calls, in order

1. `display_pdf`
   ```json
   {"url": "~/Documents/nda-2024.pdf", "page": 4}
   ```
   Keep `viewUUID`. Check `formFields` for a signature-type field on page 4 and use its bounding box if present.

2. If there is no signature field, take a screenshot to find the signature line:
   ```json
   {"viewUUID": "<viewUUID>", "commands": [
     {"action": "get_screenshot", "page": 4}
   ]}
   ```
   If the line is still unclear, ask: "Where on page 4 should it go? (e.g., bottom-right above the 'Signature' line)". A typical bottom-right spot on US Letter is `x: 400, y: 700`.

3. Place the signature and verify in one batch:
   ```json
   {"viewUUID": "<viewUUID>", "commands": [
     {"action": "add_annotations", "annotations": [
       {"id": "sig1", "type": "image", "page": 4,
        "imageUrl": "~/Desktop/signature.png",
        "x": 400, "y": 700, "width": 150}
     ]},
     {"action": "get_screenshot", "page": 4}
   ]}
   ```
   Height is auto-detected from the image. If the path does not expand `~`, I use the absolute home path.

4. If placement is off, adjust with `update_annotations` (id `sig1`, type `image`, new `x`/`y`) and screenshot again.

## Reply to the user

> "Your signature is placed on page 4 of the NDA [screenshot]. Does the position look right? I can nudge or resize it.
>
> Note: this is a visual signature image, not a certified or cryptographic digital signature. If the NDA needs a legally binding e-signature, use a dedicated signing service.
>
> The NDA may also need a date or printed name filled in, and I can help with that. When you're happy, download the signed PDF from the viewer toolbar."

## Reference files read
- `SKILL.md`
- `references/view-pdf.md`
- `references/sign.md`
