# Plan and reply: sign page 4 of ~/Documents/nda-2024.pdf

## Tool calls, in order

1. `display_pdf`, opened on the page the user named:
   ```json
   {"url": "~/Documents/nda-2024.pdf", "page": 4}
   ```
   If the server rejects `~`, retry once with the expanded absolute home path. Keep `viewUUID`. Check the returned `formFields` for a signature-type field on page 4, which would give exact coordinates.

2. `interact`, to find where the signature goes:
   ```json
   {"viewUUID": "<viewUUID>", "commands": [
     {"action": "get_screenshot", "page": 4}
   ]}
   ```
   Look for the signature line and the printed name/date lines.

3. If there is a signature field in `formFields`, use its bounding box. Otherwise ask the user for the position before placing anything.

## Message to the user (only if no signature field was found)

> I've opened the NDA on page 4. I couldn't find a fillable signature field. The signature line looks to be near the bottom of the page [describe what the screenshot shows]. Should I place your signature there (roughly x 400, y 700, bottom right), or somewhere else?

## Placement (after position is settled)

4. `interact`, signature image placed, then verified:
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
   Coordinates are PDF points, origin top-left. The `x`/`y` values above are the default for bottom right on US Letter, so I replace them with the field box or the line I saw. Height is auto-detected from the image. The `imageUrl` takes a local path, not a data: URI. As in step 1, use the expanded path if `~` is not resolved.

5. Show the screenshot and say:
   > Here is the signature on page 4. Is the position and size right? I can move or resize it, or you can drag it in the viewer.
   - Adjust with `update_annotations` (same `id`), then `get_screenshot` again.

## Closing message and disclaimer

> Done. You can download the signed PDF from the viewer toolbar. Note that this places an image of your signature. It is not a certified or cryptographic digital signature, so if the NDA needs a legally binding e-signature, use a dedicated signing service. Also check whether the NDA wants a date or printed name next to the signature. I can add those as text if you want.

## Reference files read
- `pdf-viewer/SKILL.md`
- `pdf-viewer/references/view-pdf.md`
- `pdf-viewer/references/sign.md`
