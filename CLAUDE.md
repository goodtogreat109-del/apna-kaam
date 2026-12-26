# apna-kaam

Working repository for templates, instructions and Claude skills. It holds text, not program code: there is nothing to build or test.

## Layout
- `.claude/skills/propertyplans-video/`: prepares video packages for the PropertyPlans YouTube channel (Pakistani land and property matters).
- `.claude/skills/propertyplans-thumbnail/`: makes finished thumbnails, and installs the Urdu font (`install-font.sh`). Use it before making any file with Urdu text.
- `VIDEO-TOOLKIT.md`: the video and thumbnail tools chosen for the channel, with licences.
- `videos/<yyyy-mm-dd>-<short-topic>/`: finished video packages, one folder per video. Create it when first needed.

## Rules
- **Urdu font:** use Jameel Noori Nastaleeq for all Urdu text in documents, thumbnails, voice-over scripts and on-screen video text, set right-to-left. If the font is not available where a file is being made, say so; never substitute another font silently.
- **Markdown cannot carry a font.** When a script is wanted for reading or printing, make a Word (.docx) file with the font set on the Urdu text.
- **Law:** never invent a section number, case citation, fee, tax rate or procedure. Verify it, or mark it `[VERIFY]` and list it for the user.
- **Legal terms:** the user knows CPC, PPC, Cr.P.C. and land law well. Use the proper terms without explaining them, except in content written for the public.
- **Confidentiality:** never commit case files, witness statements, CNICs, phone numbers, residents' payment details, or real people's fards or deeds. Git keeps old versions even after deletion. Use blank templates or invented examples.
- **Publishing:** never upload, publish, schedule or edit anything on YouTube or social media without the user's clear approval of that exact item.
- **Safety:** never install, run or use anything with a known risk: unsigned installers, security warnings, unclear owner or licence, non-commercial licences for channel work, or a blocked safety check. Do not work around a warning. Tell the user the risk in plain words and offer a safe alternative. The "Do not use" list is in `VIDEO-TOOLKIT.md`.
