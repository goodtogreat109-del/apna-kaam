---
name: propertyplans-video
description: Prepares a complete video package for the PropertyPlans YouTube channel - Urdu voice-over script, titles, description, tags, chapters, thumbnail text and on-screen text. Use whenever the user asks for a PropertyPlans video, script, Short, title, description or thumbnail, or gives a land topic to make a video on, such as Fard-e-Malkiat, mutation (intiqal), partition (taqseem), registry, or sale and purchase of land.
---

# PropertyPlans video package

Audience: ordinary landowners, buyers and heirs in Pakistan, mostly Punjab. They want to know what to do, where to go, which documents to take and what mistake to avoid.

## Before writing
1. Take the topic from the request. Defaults: long video, 6 to 8 minutes, Punjab. State the defaults used; ask only if the topic itself is unclear.
2. If vidIQ tools are available, check keyword demand in Urdu, Roman Urdu and English, and what similar videos have done. If not, continue and say that keywords were not checked. Never invent search volumes.
3. Verify each legal point, fee, tax rate and procedure, preferring official sources (Punjab Laws, PLRA, Board of Revenue, FBR). Mark anything unverified `[VERIFY]`. Rates and fees change: say the date they were checked.
4. If `videos/` has earlier packages, read the latest one or two and match their style.

## Script
- Simple spoken Urdu in Urdu script. Keep familiar terms: فرد ملکیت، انتقال، رجسٹری، خسرہ، کھیوٹ، کھتونی، پٹواری، تقسیم. Explain a technical term in one short line at first use.
- Short sentences that read well aloud. Write figures the way they should be spoken.
- Order:
  1. **Hook** (first 15 seconds): the viewer's problem or a costly mistake. No long greeting.
  2. **What this video gives**: one or two sentences.
  3. **Main points**: 3 to 6, each with the rule, the practical step and an everyday example using invented names.
  4. **Documents and steps**: a clear list, in order.
  5. **Common mistakes**, and how to avoid them.
  6. **Closing**: short recap, one question for the comments, subscribe request.
- Include one line saying the video is general information and that a lawyer should be consulted on a particular case.
- Do not promise results, or suggest ways to evade tax, bypass heirs or avoid legal process.
- Put on-screen text and visuals on separate lines marked `[SCREEN: ...]` and `[VISUAL: ...]`, so the voice-over can be copied without them.
- For a Short: 30 to 50 seconds, one point only, hook in the first 2 seconds.

## Titles, description, tags
- 5 titles mixing Urdu and Roman Urdu or English, under about 70 characters, main keyword early. Recommend one and say why. The video must deliver what the title promises.
- Description: 2 opening lines with the keyword, a short summary, chapters, the general-information line, 3 to 5 hashtags.
- Chapters start at 00:00. Mark them as estimates until the video is edited.
- 10 to 15 tags in Urdu, Roman Urdu and English.

## Thumbnail
- 3 options. Each: Urdu text of 2 to 5 words, the picture idea, and the colours. Text must be readable on a phone and must not repeat the title.
- Urdu text is always **Jameel Noori Nastaleeq**. AI image tools usually misdraw Urdu, so generate the picture without text and add the text afterwards in that font. Use the `propertyplans-thumbnail` skill to make the finished image.

## Deliver
- Save in `videos/<yyyy-mm-dd>-<short-topic>/`: `script.md` and `details.md` (titles, description, tags, chapters, thumbnails, sources with date checked).
- If the user wants to read or print the script, also make `script.docx`: Jameel Noori Nastaleeq, right-to-left, about 16pt.
- In the reply give the recommended title, the hook, and every `[VERIFY]` item.
- Ask before anything that spends vidIQ credits (voice-over, images, video), stating the cost.
- Never publish, schedule or change a video on YouTube without approval of that exact item.
