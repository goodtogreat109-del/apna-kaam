---
name: propertyplans-thumbnail
description: Makes finished 1280x720 YouTube thumbnails for the PropertyPlans channel with correct Urdu text in Jameel Noori Nastaleeq, plus a phone-size check. Use whenever the user asks for a thumbnail, a thumbnail redesign, or a picture with Urdu text for a PropertyPlans video.
---

# PropertyPlans thumbnail

1. Run `bash .claude/skills/propertyplans-thumbnail/install-font.sh` once per session (needs npm and pip).
2. Get the picture: the user's own photo (best), or an AI picture made **without any text**, or a simple SVG drawing. Ask before spending vidIQ credits. Keep the main subject on the side away from the text.
3. Write `thumb.json` in the video's folder:
   - `photo` or `svg`: file path relative to `thumb.json`
   - `lines`: 1 or 2 items of `{"text", "color"}`
   - optional: `badge`, `badgeColor`, `textSide` (`right` by default, or `left`), `textWidth`, `background`, `shade`
4. Run `node .claude/skills/propertyplans-thumbnail/make.js <folder>/thumb.json <folder>/thumbnail.jpg`
5. **Look at both images**, `thumbnail.jpg` and `thumbnail-phone.png`. Fix and repeat if any check fails.

## Checks
- Text reads at phone size, 2 to 5 words in all, not cut off, no broken Urdu letters.
- One subject, one idea, strong contrast. Nothing important at bottom right, where YouTube puts the video length.
- Text adds to the title and does not repeat it.
- True to the video and legally correct: do not show an undivided share as a fixed plot, or a fard as final proof of title.
- No real person's face, fard, CNIC or deed without permission; no government logo that suggests official approval.

For an important video make 2 or 3 clearly different versions and use YouTube Studio's Test & compare. Never promise a click rate: judge by the channel's own CTR and watch time.
