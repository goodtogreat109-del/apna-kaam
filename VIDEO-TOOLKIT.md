# PropertyPlans video toolkit

Checked 2026-12-26. "Tested" means it was run in a Claude cloud session for this repository.

## Do not use
| Tool | Risk |
|---|---|
| Open Higgsfield AI / Open Generative AI | Unsigned Windows installer, "no content filters", unrelated projects share the name |
| VoiceStudio | Default voice model is non-commercial; voice cloning can be misused |
| OpenMontage | Large third-party system, not inspected in depth; AGPL-3.0 |
| charlie947/social-media-skills | Blocked by the session's safety check; not inspected |

## Workflow
| Step | Use | Status |
|---|---|---|
| Topic, script, SEO | `propertyplans-video` skill; vidIQ connector | Skill ready. vidIQ connected, needs credits |
| Voice-over | Your own recording (recommended); or vidIQ voice | vidIQ needs credits |
| Motion graphics, Urdu titles, full video | Remotion plugin | Tested: Urdu renders correctly at 1920x1080 |
| Cutting, joining, sound, export | ffmpeg | Installed in the cloud session |
| Thumbnail | `propertyplans-thumbnail` skill | Tested |
| Results after upload | vidIQ; Windsor.ai connector | Connected |

## GitHub repositories
| Repository | Use | Licence | Decision |
|---|---|---|---|
| remotion-dev/skills | Official skills for video made with code: captions, maps, animation, rendering | No licence file seen. Remotion itself is free for individuals and organisations of up to 3 people | **Use**, through the official Remotion plugin |
| heygen-com/hyperframes | Makes video from HTML; alternative to Remotion | Apache-2.0 | **Keep** (user decision, 2026-12-26), with the safe settings below. Tested: Urdu renders correctly at 1920x1080 |
| calesthio/OpenMontage | Large AI video production system | AGPL-3.0 | **Do not use** |

## HyperFrames safe settings
By default it can install AI skills from the internet and send usage data. Turn both off, and use the fixed version, not `latest`:

```bash
export HYPERFRAMES_NO_TELEMETRY=1 DO_NOT_TRACK=1 HYPERFRAMES_SKIP_SKILLS=1 HYPERFRAMES_NO_UPDATE_CHECK=1
npm install --ignore-scripts hyperframes@0.10.75 gsap@3.15.0
npx --no-install hyperframes init my-video --example blank --skip-skills --non-interactive
npx --no-install hyperframes render my-video -o out.mp4
```

- In a Claude cloud session, also set `HYPERFRAMES_BROWSER_PATH` to the installed Chromium headless shell, and copy `gsap.min.js` and the Urdu font into the project instead of loading them from the internet.
- Do not use `skills`, `update`, `publish`, `share`, `cloud`, `auto`, `media-use` or a HeyGen login without the user's approval: they can download instructions, upload work or cost money.

## Desktop apps
These are full applications. They run on your own computer, not inside this repository or a Claude cloud session, so only the links are kept here. READMEs and licences read 2026-12-26; none has been installed or tested. Download only from the links below: similar names are used by unrelated projects.

| App | Use for the channel | Licence and cost | Decision |
|---|---|---|---|
| [Cap](https://github.com/CapSoftware/Cap) | Record screen, camera and voice, e.g. showing a land-record website. Use **Studio Mode** (records locally, then edit and export) | AGPL-3.0, some parts MIT. README asks for an account; cloud plan prices not checked | **Install first** |
| [OpenWhispr](https://github.com/OpenWhispr/openwhispr) | Speak and it types: script notes and drafts. 100+ languages claimed; Urdu accuracy not tested | MIT. Free on the device; cloud has a free limit | **Install second**, in Local mode |
| [VoiceStudio](https://github.com/debpalash/VoiceStudio) | AI voice, dubbing, cloning of your own voice. Lists Urdu | App AGPL-3.0, but the default OmniVoice voice model is **CC-BY-NC: non-commercial** | **Do not use** |
| [AppFlowy](https://github.com/AppFlowy-IO/AppFlowy) | Content calendar, video ideas and checklists, like Notion | AGPL-3.0 | Optional |
| [OpenSEO](https://github.com/every-app/open-seo) | Google keyword research for websites; has Claude skills | MIT. Self-hosting needs a paid DataForSEO key; hosted plan $10 a month | Skip for now. vidIQ suits YouTube better; useful if you start a website |
| [Open Generative AI](https://github.com/Anil-matcha/Open-Higgsfield-AI) (earlier "Open Higgsfield AI") | AI pictures and video | MIT code. Most models run through the MuAPI service; some picture models run locally | **Do not use** |

- **Confidential work:** never dictate or record court matters or residents' details in any cloud mode of these apps.
- **Voice cloning:** only your own voice, or with the owner's clear permission.

## Packages (names and licences checked, not tested)
| Package | Use | Licence |
|---|---|---|
| faster-whisper | Subtitles from recorded speech; check the Urdu by hand | MIT |
| auto-editor | Removes silent gaps | Unlicense |
| rembg | Cuts a person or object out of a photo | MIT |
| moviepy | Simple editing with Python | MIT |

## Font
Jameel Noori Nastaleeq v4 comes from the npm package `jameel-noori`. The font says "Free Of Charge For Urdu Lovers" and "All rights reserved", so it is installed when needed, not stored here.

## Monetised channel
- Add real value to every video: own voice, own explanation, own examples. Avoid mass-produced, near-identical AI videos.
- Use only pictures, footage and music you own or are licensed to use commercially. Keep the licence record.
- Tell YouTube (altered content setting) when realistic scenes are AI-made.
- Policies change: check YouTube Help before relying on this list.
