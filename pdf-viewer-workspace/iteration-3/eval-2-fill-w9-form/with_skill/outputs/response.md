# Plan and reply: fill /forms/w9.pdf for John Smith

## Approach
AI-assisted fill. I already have the values from the user, and W-9 fields have cryptic names (`f1_1`, `c1_1`), so I match fields to printed labels from a screenshot before filling. I do not use `elicit_form_inputs`.

## Tool calls, in order

1. `display_pdf`
   ```json
   {"url": "/forms/w9.pdf", "page": 1}
   ```
   Keep `viewUUID`. Inspect the returned `formFields` (name, type, page, bounding box).

2. `interact`, to learn what each cryptic field is:
   ```json
   {"viewUUID": "<viewUUID>", "commands": [
     {"action": "get_screenshot", "page": 1}
   ]}
   ```
   Match bounding boxes to the printed labels: Line 1 Name, Line 2 Business name, the Line 3a tax classification checkboxes (Individual/sole proprietor is the one to tick), Line 5 Address, Line 6 City/State/ZIP, and Part I SSN. The SSN may be split across several small fields, so I will check the box layout before splitting the number.

3. Ask only for what is missing. The user did not give a ZIP code, and I won't guess one.

## Message to the user (after steps 1-2)

> I've opened the W-9. I can see Name, Business name, the tax classification boxes, Address, City/State/ZIP, and the SSN boxes. I can fill almost everything from what you gave me:
>
> - Name (line 1): John Smith
> - Tax classification: Individual/sole proprietor
> - Address (line 5): 100 Main St
> - City, state (line 6): Springfield, IL
> - SSN (Part I): 555-12-3456
>
> What is the ZIP code? Also, do you have a separate business name (line 2)? If not, I'll leave it blank.

## After the user answers

4. `interact`, one batch. The `<...>` field names come from the real `formFields` and screenshot, not guessed:
   ```json
   {"viewUUID": "<viewUUID>", "commands": [
     {"action": "fill_form", "fields": [
       {"name": "<name field>", "value": "John Smith"},
       {"name": "<individual/sole proprietor checkbox>", "value": true},
       {"name": "<address field>", "value": "100 Main St"},
       {"name": "<city/state/ZIP field>", "value": "Springfield, IL <ZIP>"},
       {"name": "<SSN field(s)>", "value": "555-12-3456 (split 555 / 12 / 3456 if the form has three boxes)"}
     ]},
     {"action": "get_screenshot", "page": 1}
   ]}
   ```

5. Show the screenshot and say:
   > Here is the filled form. Please check each box, especially the SSN, since a wrong digit causes IRS mismatches. You can edit any field directly in the viewer, or tell me what to change and I'll fill it again.
   > The signature and date lines in Part II are still blank on purpose. Want to add your signature image next with the sign workflow?

## Notes
- The SSN is sensitive. I only use it in the form fields, and I don't repeat it anywhere else.
- Leave the exemption codes, account numbers and certification checkboxes alone unless the user asks.
- When finished, remind the user they can download the filled PDF from the viewer toolbar.

## Reference files read
- `pdf-viewer/SKILL.md`
- `pdf-viewer/references/view-pdf.md`
- `pdf-viewer/references/fill-form.md`
