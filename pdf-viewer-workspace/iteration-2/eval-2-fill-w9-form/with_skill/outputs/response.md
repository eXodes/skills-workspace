# Plan and reply: fill W-9

Intent: fill a form, so use the AI-assisted workflow. The user gave the values, but W-9 field names are cryptic, so I check labels visually first.

## Tool calls, in order

1. `display_pdf` (no `elicit_form_inputs`, since I already have the values)
   ```json
   {"url": "/forms/w9.pdf", "page": 1}
   ```
   Keep `viewUUID`. Inspect `formFields` (expect names like `f1_1`, `f1_2`, `c1_1`).

2. `interact`: screenshot to match cryptic field names to the printed labels
   ```json
   {"viewUUID": "<viewUUID>", "commands": [
     {"action": "get_screenshot", "page": 1}
   ]}
   ```
   Match bounding boxes to: line 1 Name, line 2 Business name, line 3a tax classification checkboxes, line 5 Address, line 6 City/State/ZIP, Part I TIN (SSN boxes).

3. `interact`: fill the fields, then verify
   ```json
   {"viewUUID": "<viewUUID>", "commands": [
     {"action": "fill_form", "fields": [
       {"name": "<line 1 Name field>", "value": "John Smith"},
       {"name": "<Individual/sole proprietor checkbox>", "value": true},
       {"name": "<line 5 Address field>", "value": "100 Main St"},
       {"name": "<line 6 City, state, ZIP field>", "value": "Springfield, IL"},
       {"name": "<SSN part 1 field>", "value": "555"},
       {"name": "<SSN part 2 field>", "value": "12"},
       {"name": "<SSN part 3 field>", "value": "3456"}
     ]},
     {"action": "get_screenshot", "page": 1}
   ]}
   ```
   The real field names come from step 1 and 2. Line 2 (business name) stays blank, since none was given. The SSN is split across boxes if the form uses separate fields.

## Reply to the user

> "Here's the W-9 with your details filled in [screenshot]:
> - Name: John Smith
> - Tax classification: Individual/sole proprietor checked
> - Address: 100 Main St, Springfield, IL
> - SSN: 555-12-3456
>
> Still open: the ZIP code (not provided; I left it blank), the business name on line 2 if you have one, and the signature and date in Part II. Please check each box in the viewer. You can edit any field directly there, or tell me what to change. If you want to add your signature image, I can do that next with the sign workflow. When you're done, download the PDF from the viewer toolbar. It holds your SSN, so store and send it securely."

## Reference files read
- `SKILL.md`
- `references/view-pdf.md`
- `references/fill-form.md`
