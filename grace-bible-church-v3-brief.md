# Grace Bible Church v3 — Phase 1 Foundation Brief
*Tier 3 Inhabitable World — "Cross the Threshold". Replaces v2's Living Page concept. Canonical reference for all subsequent phases.*

---

## Confirmation Recital

1. **Three Foundations.** Purpose (the 3D building IS GBC — visual identity through actual architecture). Restraint (80% still / 20% moves — only the active scene's anchor is loud; outdoor scene's only motion is camera + birds + trees in breeze; indoor scenes are sanctuary stillness). Performance (60fps mid-mobile or it's failed).
2. **Anchor Object.** **The Church Itself.** A procedural 3D model of the GBC building — dome silhouette, white columned portico (the sanctuary addition on the right), surrounding parking lot, tree line. Visitor walks from parking lot → portico → lobby → sanctuary doors → inside the sanctuary → 180° turn → back doors revealing missions → settles at the pulpit. The architecture is the navigation.
3. **Failure mode being watched.** **Floating-shape syndrome** flipped — the risk here is the OPPOSITE: building geometry that's too literal/CAD-like and reads as a real-estate virtual tour instead of a cinematic experience. Rule: building geometry stays IMPLIED + atmospheric (silhouette + warm light + materials), not photoreal-floorplan-walkthrough. We're rendering a *feeling of place*, not a Matterport scan.
4. **Phase Closeout Block.** Will appear at the end of every phase response.
5. **Skill Discovery Protocol.** Run. No changes since v2. `3d-web-experience`, `frontend-design`, `algorithmic-art` (for tree silhouettes), `web-artifacts-builder` available.
6. **Mode identification.** **Remake Mode (deep)** — Paul threw out the v2 anchor (3D Bible) and pivoted to the building. Existing v2 content + brand + infrastructure are kept; the 7-scene scroll score and the entire 3D layer are rebuilt.
7. **Bug Audit commitment.** Pre-Push Bug Audit (Part 6) runs before any "ready to deploy" claim. Specific failure modes watched on THIS project: **#1** (`document` access in render bodies given the heavier camera-path orchestration), **#4** (drei `<Environment>` HDRI for sky), **#13** (GSAP ScrollTrigger race — the building walk path is ScrollTrigger-orchestrated through a long camera curve). Per-component WorldErrorBoundary discipline carried from v2's post-launch hardening so a single failure can't blank the world.
8. **File Structure Protocol.** Followed. Reusing v2's Next.js 14 App Router structure; new 3D primitives slot into `components/three/` under their architectural-element names.
9. **Anti-AI-Tell rules.** Followed. No auto-numbered section labels. No "label + explanation" pairs. No filler microcopy. No generic CTAs — every CTA names the action specifically. Mirror test applied. All copy preserved from v2's humanizer-cleared output where possible.
10. **Experience Tier.** **Tier 3 — Inhabitable World.** Same as v2. All eight World-Building Patterns active. The new anchor leans harder into Spatial Navigation (literal walking) and Environmental Storytelling (the building tells the brand without explanatory text).
11. **Asset Readiness Check.** **HDRIs:** Poly Haven CC0 for sky/dawn (search: "kloofendal_48d_partly_cloudy", "kiara_1_dawn", "spruit_sunrise") and warm interior (church_interior, chapel). Paul runs Nano Banana Pro manually if needed. **PBR materials:** AmbientCG CC0 — asphalt (parking lot), painted-stucco (building walls), brick (sanctuary), wood (pews + pulpit + portico ceiling). **Real photography:** **858 professional photos** in `StudioWork/GBC/Highlights/`. 20 curated into `public/photos/curated/`. **Sound:** Freesound CC0 — outdoor bird/wind bed, sanctuary room tone with reverb, organ pedal, distant congregational singing, footstep foley on asphalt/wood, double-door open creak. **3D models:** procedural Three.js — dome as parametric ribbed half-sphere, walls as boxes, columns as cylinders, pews as instanced meshes. Production upgrade: Paul runs Hyper3D/Luma Splat on exterior photos for photoreal building.
12. **Humanizer Pass commitment.** All copy through humanizer rules. Watching specifically on THIS project: temptation toward **architectural-pomp language** ("nestled in the Tennessee foothills", "graces the parking lot with", "the iconic dome stands as a beacon") — kill all of it. Real copy is specific and unfancy.
13. **Font choice commitment.** **Original v2 lock holds:** Newsreader (display) + Inter Tight (body, still flagged for Phase 5 review) + Cormorant Garamond Italic (scripture callouts). No change — the warm cream/ink/gilt + editorial type works equally well for architectural inhabitation.
14. **Complexity-vs-Vision match commitment.** Maximalist vision (full building + walk path + 7 distinct interior/exterior scenes + sound layered by location). Implementation must match: long-form Catmull-Rom camera curve, scene-level material swaps as camera passes location boundaries, position-dependent ambient bed (outdoor → portico echo → lobby muffled → sanctuary reverb → silence), 20 curated photos placed at meaningful architectural positions. Will NOT under-build (a 3D building with 4 scenes inside would fail Tier 3); will NOT over-build (no commissioned photogrammetry until post-launch).

Recital ends.

---

## Project Metadata

| Field | Value |
|---|---|
| **Project name** | Grace Bible Church v3 (gbc-dayton-tier3-architecture) |
| **Predecessor** | grace-bible-church-v2 (Living Page anchor — replaced) |
| **Source URL** | gbcdayton.org (current Clover Sites template) |
| **Target stack** | Same as v2 — Next.js 14 + R3F + drei + Lenis + GSAP/ScrollTrigger + Tailwind + Howler |
| **Deployment** | Self-Deploy by Paul (Kingdom Digital Services) |
| **CMS** | Markdown-driven (carried from v2) |
| **Mobile traffic** | 65–75% (carried) — adaptive quality required |
| **Build scope** | Production-ready Tier 3 |
| **Sacred cows** | gbc logo, tagline, service times, address, accessibility note |
| **Build mode** | Phased (estimated 4 phases — Phase 2 reuse v2 scaffold + new 3D primitives, Phase 3 building geometry + walk path, Phase 4 photo placement + interior + sound, Phase 5 polish + Bug Audit) |
| **Mode** | Remake (deep — anchor pivot from Bible to Building) |
| **Outputs folder** | `Websites/grace-bible-church-v3/` |

---

## Vision (Carried from v2 + Concept Pivot)

| Dimension | Value |
|---|---|
| **The feeling** | Welcome + Reverence — now expressed through *recognition* (the visitor sees the actual GBC building before they ever walk in) |
| **The audience** | Visitor scanning the vibe + current congregant using as weekly resource (carried) |
| **The personality** | Steady. Scholarly. Gracious. (carried) |
| **Bold dial** | Push the envelope (carried) — Tier 3 expression: no church website does this. The Bible anchor (v2) was clever-abstract; this is clever-literal. |
| **Tier** | **3 — Inhabitable World** |
| **Emotional outcome** | A visitor closes the site and remembers two things: (1) what the actual building looks like, and (2) the feeling of having already walked inside. When they pull into the parking lot on Sunday morning, the building is *familiar.* |

---

## The Concept (Locked)

### Anchor Object: "The Church" — procedural 3D model of the GBC building

The visitor inhabits the actual architecture. Each scroll-scene is a different location in the building. No metaphor — the building IS the experience.

**Why this anchor beats the v2 Bible anchor:**
- Literal to the brand (it's the brand's *building*, not a stand-in)
- Differentiating — no church website in the category renders its actual building as a navigable 3D world
- Scholarly — restrained architectural presentation, not flashy
- Reverent — light, scale, silence carry the feeling
- Gracious — the visitor is invited in; the doors literally open

**What it does NOT do (rule, not preference):**
- No floor-plan-style virtual tour feel (this is cinema, not Matterport)
- No CAD-line geometry visible — silhouettes + materials, never wireframes
- No clutter inside (the lobby has the coffee station and the doors; the sanctuary has pews + pulpit; everything else is implied via light + acoustics)
- No populated crowds — photos are flat billboards, not 3D people
- The building stays warm-amber-lit at every interior scene — only the exterior shifts time-of-day

### Aesthetic Direction: "Architectural Reverence" (refinement of v2's Editorial Reverence)

Same color lock, same typography, same restraint discipline — but the inhabited space is now real architecture instead of a metaphor.

**Reference energy:** Persepolis Reimagined (architectural exhibition treatment) + Le Jardin Extraordinaire (atmospheric place-feeling) + Cloud Castles (painterly clay-rendering aesthetic from bouncing warm light).

### Color Lock (carried from v2)

| Role | Token | Hex |
|---|---|---|
| Bone | `--bone` | `#F4ECDC` |
| Ink | `--ink` | `#1A1410` |
| Gilt | `--gilt` | `#C8964A` |

Outdoor scenes: dawn/morning sky with warm gilt sun. Indoor scenes: bone surfaces with warm gilt accent light pouring through windows. The same color lock reads as "cream cathedral light" inside and "morning Tennessee sun" outside.

### Type Pair (carried from v2)

Newsreader (display) + Inter Tight (body — flagged Phase 5) + Cormorant Garamond Italic (scripture callouts).

---

## Scroll Score — Homepage (7 Scenes)

Each scene has: 3D state, content state, motion state, sound state, user goal. All seven exist on a single long-scroll page. Camera walks a continuous Catmull-Rom curve through them.

| # | Scene | Location | 3D state | Content | Motion | Sound | User goal |
|---|---|---|---|---|---|---|---|
| 1 | **Approach** | Parking lot, ~30m from portico | Dawn sky HDRI; building in mid-distance; dome catches sun; tree line behind; asphalt parking lot with painted stripes; subtle low-poly trees swaying | Hero **Grace Bible Church** display; service times caption; CTA **Plan a Sunday visit** | Slow drone-style descent at load; then standing-still with 1° breath; trees sway in implied breeze | Outdoor bed: Tennessee morning birdsong, distant traffic on Old Washington Hwy, ambient wind; loader fade-in dovetails with bird call | Recognize the building |
| 2 | **The Portico** | Standing in front of double doors | Camera walks toward the portico (4-5s slow dolly); white columns frame the doors; doors closed at rest | **You are welcome here** — pulled verbatim from the sign outside | Walk-cam idle (slight bob), then door-open animation triggered by scroll (1.5s ease-out, doors swing inward, warm light spills out) | Footsteps on asphalt; bird sounds reduce slightly under the portico's acoustic shadow; door creak as it opens; warm interior bed seeps out | Cross the threshold |
| 3 | **The Welcome** | Inside the lobby | Walk into the entry hall; wood-paneled walls implied; warm gilt overhead light; 4 photo billboards mounted on implied walls (welcome desk shot, coffee station, families arriving, greeter handshake) | What to expect caption + brand-toned greeting paragraph + **Send a connection card** CTA | Camera continues walking forward at slow pace; photos pass at parallax depths; one of the photos slightly highlighted when it's at the focal point | Indoor lobby bed: muffled distant singing from sanctuary, low murmur of greetings, slight reverb; footsteps shift to carpet/wood | See the warmth |
| 4 | **The Sanctuary Doors** | Standing in front of the sanctuary's interior doors | Camera holds; sanctuary's closed double doors ahead; warm light leaking from underneath; this week's scripture appears in 3D type at the threshold; sermon series + latest sermon embed pin to right margin | This week's scripture (3D gilded), sermon series name + latest sermon thumbnail link | Scripture rises off the implied air, gilds left-to-right; doors very slightly pulse with the implied music behind them | Distant congregational singing comes into focus; organ pedal note enters and sustains through Scenes 4–6 | See what's being taught |
| 5 | **Inside the Sanctuary** | Stepping into the sanctuary | Doors open; camera enters; pews on both sides; dome ceiling rises overhead with implied dome windows casting warm shafts; pulpit ahead at the center; 6 photo billboards distributed at meaningful architectural positions (one at the pulpit area showing teaching, one at the choir area, two on the side walls showing congregation, one at GraceKids dismissal door, one at the back showing fellowship) | The Four Core Values appear at structural locations as the camera passes them — Teach the Word at the lectern, Care for each other near the front pews, Worship the Lord at the choir loft, Share the Gospel on the back wall (camera will turn to face it in Scene 6) | Camera walks down the center aisle slowly; dome light shafts crawl as if morning is advancing; one ambient bird crosses the implied dome windows once (Ambient Life detail) | Full sanctuary acoustic — long reverb tail, organ pedal still sustained, congregational humming barely present; one child laugh from back of room ~mid-scene | Feel the room |
| 6 | **Outward** | At the pulpit, turning 180° to face the back doors | Camera at the pulpit looks back at the back of the sanctuary; the back doors open; outside is now night sky with a slow-rotating low-poly globe and 24 missionary pin-lights flickering like candles | **We send people. Here's where they are.** + count + Core Value **Share the Gospel** + CTA **Pray for our missionaries** | Camera 180° turn (~2.5s); globe rotation begins | Organ pedal resolves up to higher sustain — only musical movement; outdoor night sounds (crickets) drift in through opened back doors | See the global reach |
| 7 | **The Invitation** | Camera returns to the pulpit, facing forward | Camera turns back, settles facing the pulpit; sanctuary lights soften; bookmark ribbon with weekly events lives on the pulpit edge; warm overhead light dims gradually | **Come and see.** Service times. Address with embedded map. Accessibility note as quietly proud detail. **Send a connection card** CTA. Footer info appears on the pulpit's wood as if engraved | Final lighting falloff over 4s | Ambient bed fades to silence over the final 3s | Take next step |

**Spine of the scroll:** the **camera walk path.** ScrollTrigger drives a single 0..1 progress that interpolates camera position along a Catmull-Rom curve through the 7 scene anchors. The path is the architecture experienced over time.

---

## Site Architecture (Carried from v2, mostly unchanged)

Same 17 routes. The HOMEPAGE is fully rebuilt for the new anchor. Subpages stay as v2 left them with one exception:

| Route | v2 status | v3 change |
|---|---|---|
| `/` | Living Page Bible | **Fully rebuilt — Cross the Threshold** |
| `/about/beliefs` | Scrollytell with ScopedBibleScene (Bible-themed) | **Refactor — replace ScopedBibleScene with a scoped *sanctuary* scene that page-turns scripture references as the visitor reads each belief**. Or simplify to a clean editorial scrollytell without the 3D component if it adds drag. (Decision deferred to Phase 4b — try without first, add scoped 3D only if the page feels too flat.) |
| `/visit` | Editorial prose | Keep as v2 |
| `/about/leadership`, `/about/mission`, `/about/values` | v2 content | Keep |
| `/ministries`, `/ministries/[slug]` | v2 directory + detail | Keep |
| `/grace-groups` | v2 5-card grid | Keep |
| `/calendar`, `/sermons`, `/live` | v2 live-data routes | Keep |
| `/missions` | v2 filterable 24-missionary directory | Keep |
| `/next-steps`, `/give`, `/contact`, `/accessibility` | v2 routes | Keep |

---

## Better-Solution Audit (Carried + New for v3)

Carried from v2 (still recommended): loading-as-theater, accessibility-as-moment, scrollytell beliefs, filterable ministries, Grace Groups card grid, line-icon Core Values, YouTube-as-CMS sermons, Planning Center as single calendar source, default-muted sound with obvious toggle, adaptive quality via GPU detection, prefers-reduced-motion as a real designed static experience, ErrorCatcher + WorldErrorBoundary defense in depth.

**New for v3:**

1. **Photo curation curated set + production set.** Phase 1 ships with 20 evenly-sampled photos from the 858-photo Highlights archive in `public/photos/curated/`. Paul reviews them, swaps individual files (rename only — no code change needed), and tells me which photos belong to which scene at Phase 4a. Default mapping below uses sequential numbering as proxies; Phase 4a refines.

2. **Building model — procedural now, photoreal-via-Luma later.** Phase 3 ships the procedural building (dome + portico + sanctuary box + lobby box + parking lot + trees). At any point post-launch, Paul runs Luma Splat on the 858-photo archive → drops the splat into `public/models/gbc-building.splat` → procedural geometry hides behind a feature flag, splat takes over. The walk path, photo placements, and sound layer all stay identical.

3. **The walk path is the spine — needs Phase 3 focus.** v2's spine was page-turns. v3's spine is a Catmull-Rom curve through 7 keyframes. Most of Phase 3 is dialing in this curve so it *feels* like walking — bob, lean-into-turns, gentle deceleration at scene anchors. This is where Tier 3 lives or dies.

4. **Carry the sound design honesty from v2.** The position-dependent ambient bed (outdoor → portico → lobby → sanctuary → back) is the most powerful single Tier 3 feature available here. Worth Paul running Suno or sourcing custom audio for the organ pedal + congregational humming.

---

## File Structure (Built on v2)

```
grace-bible-church-v3/                                  cloned from v2, then mutated
├── grace-bible-church-v3-brief.md                      ← THIS FILE
├── README.md                                            ← update reference + new tech notes
├── package.json + tsconfig.json + next.config.js + tailwind.config.ts + postcss.config.js
├── .env.example + .gitignore
├── app/                                                 unchanged from v2 EXCEPT:
│   ├── page.tsx                                         ← REBUILD (new homepage assembly)
│   ├── opengraph-image.tsx                              ← update hero composition (dome silhouette)
│   ├── icon.tsx + apple-icon.tsx                        ← carry from v2 (gilt 'g')
│   └── about/beliefs/page.tsx                           ← refactor (drop ScopedBibleScene or replace)
├── components/
│   ├── sections/                                        ← REBUILD all 7 with new architectural names:
│   │   ├── Approach.tsx                                 ← Scene 1 — parking lot
│   │   ├── Portico.tsx                                  ← Scene 2 — front doors
│   │   ├── Welcome.tsx                                  ← Scene 3 — lobby
│   │   ├── SanctuaryDoors.tsx                           ← Scene 4 — scripture at the threshold
│   │   ├── Sanctuary.tsx                                ← Scene 5 — inside, four values
│   │   ├── Outward.tsx                                  ← Scene 6 — back doors + globe
│   │   └── Invitation.tsx                               ← Scene 7 — close
│   ├── three/                                           ← REPLACE Bible-specific with Building-specific:
│   │   ├── BuildingWorld.tsx                            ← NEW master Canvas (replaces BibleWorld)
│   │   ├── ChurchExterior.tsx                           ← NEW dome + portico + sanctuary box + lobby
│   │   ├── ChurchInterior.tsx                           ← NEW lobby + sanctuary interior
│   │   ├── Dome.tsx                                     ← NEW parametric ribbed half-sphere
│   │   ├── Portico.tsx                                  ← NEW columns + roof + doors
│   │   ├── Pews.tsx                                     ← NEW instanced mesh
│   │   ├── Pulpit.tsx                                   ← NEW raised platform
│   │   ├── Doors.tsx                                    ← NEW pivot-hinge doors with open animation
│   │   ├── ParkingLot.tsx                               ← NEW ground plane + parking stripes shader
│   │   ├── TreeLine.tsx                                 ← NEW low-poly trees with sway
│   │   ├── SkyDome.tsx                                  ← NEW HDRI environment + sun + drift
│   │   ├── ScriptureType.tsx                            ← CARRY from v2 (replace font URL with bundled default — already done in v2 hardening)
│   │   ├── GlobeMap.tsx                                 ← CARRY from v2 (used in Scene 6)
│   │   ├── PhotoBillboard.tsx                           ← CARRY from v2 (place at architectural positions)
│   │   ├── DustMotes.tsx                                ← CARRY from v2 (used in sanctuary light shafts)
│   │   ├── PostFX.tsx                                   ← CARRY from v2
│   │   ├── SceneController.tsx                          ← CARRY from v2 (the scroll → progress bridge)
│   │   ├── CameraRig.tsx                                ← REPLACE keyframes (new walk path curve)
│   │   ├── AdaptiveQuality.tsx                          ← CARRY from v2
│   │   ├── SoundDirector.tsx                            ← REPLACE thresholds (new scene boundaries + position-dependent sounds)
│   │   ├── Bible.tsx                                    ← DELETE
│   │   ├── Page.tsx                                     ← DELETE
│   │   ├── BookmarkRibbon.tsx                           ← REUSE for the pulpit-edge events ribbon in Scene 7
│   │   ├── StainedGlassLight.tsx                        ← REFACTOR — split into OutdoorLight + InteriorLight
│   │   └── ScopedBibleScene.tsx                         ← DELETE (or refactor to ScopedSanctuaryScene if Beliefs page needs it)
│   ├── layout/ × 4                                      ← CARRY ALL (Nav, Footer, MuteToggle, AccessibilityNote)
│   ├── ui/ × 11                                         ← CARRY ALL (Button, ErrorCatcher, WorldErrorBoundary, Loader, MinistryRibbon, SermonCard, CalendarMonthList, MissionaryCard, CoreValueIcon, CustomCursor, DevHud)
│   └── providers/ × 2                                   ← CARRY ALL (Lenis, Audio)
├── lib/ × 11                                            ← CARRY ALL
├── hooks/ × 6                                           ← CARRY ALL
├── styles/tokens.css                                    ← CARRY
├── types/index.ts                                       ← CARRY + add Keyframe export
├── content/ × all                                       ← CARRY (beliefs, ministries, missionaries, grace-groups, scripture, staff — unchanged)
└── public/
    ├── photos/
    │   ├── curated/                                     ← NEW 20 photos sampled from StudioWork/GBC/Highlights
    │   ├── church/ + grace-groups/                      ← CARRY v2 photos (legacy paths preserved for code that references them)
    │   ├── staff/ + missionaries/                       ← carry .gitkeep
    │   ├── exterior/                                    ← NEW (drop additional exterior shots here later)
    │   └── interior/                                    ← NEW (drop additional interior shots here later)
    ├── fonts/, og/, favicon/, models/, hdri/, audio/   ← CARRY structure
```

**Photo-scene mapping (Phase 1 default — Paul refines at Phase 4a):**

| Scene | Default photos (sampled) | What to look for in Paul's curation |
|---|---|---|
| Approach | (no photos — sky + building only) | — |
| Portico | (no photos — doors only) | — |
| Welcome (Scene 3 — lobby) | GBC-0050, 0095, 0140, 0185 | Lobby greeting / coffee station / welcome desk / families arriving |
| Sanctuary doors (Scene 4) | (no photo) | — |
| Inside Sanctuary (Scene 5) | GBC-0230, 0275, 0320, 0365, 0410, 0455 | Worship, teaching, congregation, choir, GraceKids, fellowship |
| Outward (Scene 6) | (globe only) | — |
| Invitation (Scene 7) | GBC-0500, 0545 | A closing fellowship shot, or a "last person leaving" feel |

Paul renames or moves photo files; references in code use the same filenames, no rebuild needed.

---

## Phased Build Plan

| Phase | Scope | Approx files | Auto-advance? |
|---|---|---|---|
| **1 — Foundation** *(this brief)* | Recital, concept lock, scroll score, reuse plan, file structure, asset plan | This file + bootstrapped v3 folder | **Requires Paul sign-off before Phase 2** |
| **2 — Cleanup + new section shells + camera curve** | Delete Bible-specific files; rewrite the 7 section components with architectural names + transparent backgrounds; rewrite CameraRig with the new Catmull-Rom walk-path; new SceneController boundaries; rewrite app/page.tsx to assemble the new homepage; rewrite BibleWorld → BuildingWorld | ~12 | Auto |
| **3 — Exterior (dome + portico + parking lot + sky)** | Dome.tsx, Portico.tsx, ParkingLot.tsx, TreeLine.tsx, SkyDome.tsx, ChurchExterior.tsx assembly; OutdoorLight + sun; door-open animation; scene 1+2 lighting | ~8 | Auto |
| **4 — Interior (lobby + sanctuary + photos + sound)** | ChurchInterior.tsx, Pews.tsx, Pulpit.tsx, Doors.tsx (sanctuary's), InteriorLight; place 10 curated photos as billboards at architectural positions; SoundDirector new thresholds + position-dependent ambient swaps; scenes 3+4+5+6+7 all wired | ~10 | Auto |
| **5 — Polish + Bug Audit** | Custom cursor (carry from v2 — already done), OG image update for dome silhouette, performance pass, full Quality Gates + Pre-Push Bug Audit, QUALITY-GATES-V3.md | ~3 | Stops at end |

**Asset pause points:** none required during the phased build itself. Optional pause points (Paul can choose to pause for these but they upgrade non-destructively):
- After Phase 3 if Paul wants a real Tennessee-rural HDRI sky (Poly Haven or Nano Banana)
- After Phase 4 if Paul wants to record the actual GBC sanctuary's ambient bed (better than Freesound)
- Anytime: Paul runs Luma Splat on the 858 photos to generate a photoreal building splat, drops in `public/models/gbc-building.splat`

---

## Quality Gates Reference (Checked at Phase 5)

Same Part 5 gates as v2. Same Bug Audit Part 6 checklists. No new gates introduced.

**Specific carryovers from v2's hardening that v3 inherits automatically:**
- Per-component WorldErrorBoundary discipline inside the Canvas
- next/font/google for Newsreader (with `adjustFontFallback: false`) + Inter Tight + Cormorant Garamond
- Generated OG image via next/og (file-path-404-proof)
- Generated favicon via app/icon.tsx
- DevHud (dev only) shows tier + reduced-motion + scene progress
- Adaptive quality detection + low-tier fallback to static editorial page
- ScrollTrigger registered at module top in lib/gsap.ts
- No `useRef<T>(null)` with manual `.current =` assignment

---

## Resume Protocol

If a future conversation needs to resume this build, the resume prompt should reference:
- This brief: `grace-bible-church-v3-brief.md`
- The system doc: `immersive-3d-system.md` (with the strengthened HARD RULE against deploy/maintenance docs from v2)
- The humanizer: `humanizer.md`
- All v3 project code files

**Decisions in this brief are LOCKED.** Do not re-litigate the anchor object (Church building), the Concept (Cross the Threshold walk path), the color lock, the type pair, the scroll score, or the experience tier in subsequent phases unless Paul explicitly requests a change.

---

═══════════════════════════════════════════════════
PHASE 1 COMPLETE — RESUME INSTRUCTIONS
═══════════════════════════════════════════════════

WHAT'S DONE THIS PHASE:
  • v3 folder bootstrapped from v2 (126 files cloned, all v2 content + infrastructure ready to reuse)
  • 20 photos curated from StudioWork/GBC/Highlights into public/photos/curated/
  • Confirmation Recital (14 items) delivered with the architectural pivot acknowledged
  • New anchor object locked: The Church (procedural 3D building)
  • New 7-scene scroll score written (parking lot → portico → lobby → sanctuary doors →
    inside sanctuary → 180° outward to back doors with missions globe → return to pulpit)
  • Brand lock confirmed unchanged (Bone/Ink/Gilt + Newsreader/Inter Tight/Cormorant)
  • Reuse plan from v2 documented (~80% of v2 carries; only the 3D world + sections + homepage rebuild)
  • File structure mapped (delete list, replace list, carry list)
  • Asset plan written (procedural + CC0 free, with Luma Splat upgrade path)
  • Photo-scene default mapping documented (Paul refines at Phase 4a)
  • Better-Solution Audit carried from v2 + 4 new v3-specific items

FILES PRODUCED THIS PHASE:
  • grace-bible-church-v3/grace-bible-church-v3-brief.md     ← this brief
  • grace-bible-church-v3/  (126 files cloned from v2)
  • grace-bible-church-v3/public/photos/curated/  (20 photos)

NEXT PHASE: Phase 2 — Cleanup + new section shells + camera curve
  • Delete Bible/Page/ScopedBibleScene (no longer used)
  • Rewrite 7 section components with new architectural names
  • Rewrite CameraRig with the new Catmull-Rom walk-path keyframes
  • Rewrite SceneController boundaries for new scene thresholds
  • Rewrite app/page.tsx to assemble the new homepage
  • Rewrite BibleWorld → BuildingWorld
  Files touched: ~12

TO CONTINUE IN THIS CHAT:
  Just say: "Run Phase 2"

TO RESUME IN A FRESH CHAT:
  Upload immersive-3d-system.md + humanizer.md + grace-bible-church-v3-brief.md
  Paste: "Resume Grace Bible Church v3 at Phase 2. Anchor: The Church building.
          Concept: Cross the Threshold. Color lock + type carried from v2.
          126 v2 files in place, 20 photos curated. Run the Recital, then proceed."

═══════════════════════════════════════════════════
