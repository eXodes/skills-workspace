# Response

## Tool calls (in order)

1. `Read(file_path="/forms/w9.pdf")` to inspect the form and find its fields.
2. `Bash(command="python3 -c \"from pypdf import PdfReader; print(PdfReader('/forms/w9.pdf').get_fields())\"")` to list the fillable field names.
3. If fields exist, fill them with pypdf using a script in the scratchpad and write the result to a new file, `/forms/w9-filled.pdf`. The original stays untouched.
4. Re-read the output PDF and check the values landed in the right boxes.

I would not call any interactive viewer, because none is available.

## Reply to the user

Before I fill the form, one thing to check. Your SSN is sensitive, so the filled PDF will contain it in plain text. I'll save it as a new file and leave the original alone. Keep it off shared drives and only send it to the requester over a secure channel.

Planned entries:

| W-9 field | Value |
|---|---|
| Line 1, Name | John Smith |
| Line 2, Business name | (blank, sole proprietors use their own name) |
| Line 3a, Tax classification | Individual/sole proprietor or single-member LLC |
| Line 5, Address | 100 Main St |
| Line 6, City, state, ZIP | Springfield, IL (ZIP needed) |
| Part I, SSN | 555-12-3456 |

Questions:
- What is the ZIP code?
- Any exemption codes (lines 4)? Most sole proprietors leave them blank.
- Do you want to sign and date? Part II needs your signature, which I won't add for you.

Give me the ZIP and I'll produce `/forms/w9-filled.pdf` for you to review and sign.
