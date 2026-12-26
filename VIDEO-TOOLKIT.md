# PropertyPlans video toolkit

Checked 2026-12-26. "Tested" means it was run in a Claude cloud session for this repository.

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
| heygen-com/hyperframes | Makes video from HTML; alternative to Remotion | Apache-2.0 | Good second choice. Not tested. 401 MB, so not copied |
| calesthio/OpenMontage | Large AI video production system | AGPL-3.0 | Reference only: heavy, and many parts may need paid services |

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
