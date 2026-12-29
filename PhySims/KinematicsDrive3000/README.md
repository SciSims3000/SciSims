# Kinematics Drive 3000 — Leppington v3.8

Offline educational driving simulation for secondary science, with a 5 × 5 km map around Leppington NSW, dry roads, no traffic, an endless test road, and eight investigation chapters.

## Run locally
Open `index.html` directly in a modern browser. No setup, account, external scripts, API key or internet connection is required for driving. WebGL 3D is preferred; the compatibility renderer also works without WebGL.

## GitHub Pages deployment
1. Extract this ZIP locally.
2. Copy the contents into the chosen folder within the existing SciSims GitHub Pages source (for example, `Physics/KinematicsDrive3000/` if that matches the repository structure).
3. Commit the files without replacing the repository's existing home page or workflow. The folder's `index.html` is the entry page. Preserve the existing Pages configuration.
4. Once GitHub Pages has published, open that folder URL. Confirm that the version header reads 3.8.
5. Test on a school-managed device: W/arrow forward, R reverse, S/arrow brake, A/D or left/right steering, pause, collisions, off-road resistance, GPS, campaign, graphs, session JSON and CSV downloads.

The HTML is self-contained; it does not download the separate data files. Keep `DATA_SOURCES.md` and the two machine-readable datasets alongside the game for provenance. No external service receives student recordings. Students export their own CSV/session files and campaign progress when needed.

The classroom guide and investigation sheets are accessible in the simulation. Student reflections require teacher judgement; campaign files are student-editable and are not secure assessment records.

## Release 3.8 — Classroom investigation catalogue
- Search ten guided investigations and filter by suggested Years 7–12. See approximate teaching time, aim, student questions and the evidence students should collect.
- Each activity has a direct, versioned guide link (e.g. `#kd=1&guide=g4`), a printable worksheet and a prepare-here action. The complete catalogue can be exported as CSV. These are teaching suggestions, not formal syllabus mapping.
- Shared guided activities preserve the guide ID, reveal a collapsible student task and notes panel, and retain tagged trial results and observations across retries. Raw motion data are exported separately.
- Map-based investigation preflight now uses mapped terrain even if the current drive is on the flat track; switching investigations still preserves the previous recording in session review.
- Automated validation: 38 catalogue checks and four export checks passed; prior physics trajectory comparisons were unchanged. Classroom hardware and live browser visual testing remain outstanding.

## Release 3.7 — Shareable classroom activity links
- On the activity launcher, open **Share a classroom activity** to generate a direct link for a built-in mode or pack. The student opens a paused, prepared activity rather than having to select it manually.
- **Teacher challenge codes & links** shares a configured investigation; **Create pack link** shares the pack draft. The versioned, validated URL fragment contains definitions only, not recordings, pack attempts or predictions. Links longer than 8,000 fragment characters fall back to pack files.
- Invalid links return to the chooser with a recovery message. Links are read on first load only, so they cannot interrupt an active recording.
- Automated validation: 35 link checks passed, prior regression suites passed, and compared motion trajectories were unchanged.

## Release 3.6 — Activity launcher and simplified driving
- Opening screen offers direct choices for free drive, endless road, four graph challenges, GPS journeys, class packs and controls practice.
- Activities pauses the active view and Resume preserves the existing recording and pack. Reaction-time trials interrupted by the launcher are marked invalid.
- Choose default graph targets directly (6 m/s, 18 s), with all existing custom settings available under Activity setup & teacher tools.
- Start/Pause and Reset are above the car (above the graph on narrow screens); context-sensitive keyboard hints and compact navigation.
- Teacher tools, device setup, campaign and data review remain accessible. Simulation updates and driving input are suspended while the launcher is visible.
- Original driving dynamics, recording clock and challenge scoring unchanged.

## Release 3.5 — Teacher challenge packs
- Build up to twelve ordered built-in or custom graph challenges with editable prompts, pass thresholds and optional per-task numerical coaching.
- Two ready-made sequences: Motion foundations and Signed motion extension.
- Share pack definition files (KD3KP), open as a student, select or advance to unpassed tasks, and repeat attempts with the same settings.
- Save and restore student progress separately (KD3KR); export all scored and interrupted attempts as a summary CSV. Interrupted attempts cannot pass. Keep raw recordings separately.
- Pack files and saved progress are local and editable, not secure assessment records. A maximum of 200 summary attempts is retained per active pack.
- No changes to vehicle physics or graph tracking-score formulas.

## Release 3.4 — Design your own motion
- Graph match now includes a custom profile editor with 2–12 editable time/signed-velocity points and three examples.
- Preview any of the four linked target graphs; check distance, displacement and final velocity predictions; export target points separately from measured samples.
- Validate time order, explicit zero crossing, speed limits and achievable full-pedal asphalt acceleration/braking. Target duration 4–60 s.
- Existing challenge codes now carry custom points. Retry and phase comparison require the exact same custom profile, and the recording setup records its points.
- No changes to vehicle integration, original templates, campaign or original raw sample export.

## Release 3.3 — Graph matching debrief
- Phase-specific, simulation-time-weighted RMSE and signed mean error for all eight target motion profiles and all four graph types.
- Identifies the fully measured phase with the largest RMSE; incomplete or missing periods are labelled.
- Previous completed attempt comparison for identical graph kind, profile, peak speed and duration; one-click repeat and phase evidence CSV.
- Optional live numerical coaching (the graph itself stays visible). All scoring, physics and original raw sample exports remain unchanged.
- Phase comparison history is session-only. Export phase evidence before closing the simulation.

## Release 3.2 — Classroom readiness
- Optional paused 3-second graphics check, with downloadable diagnostic JSON and an estimated clock capacity. It does not benchmark actual physics load.
- Live clock-pace display compares simulated time with elapsed real time; exports retain the fixed simulation timestamps.
- One-click Classroom graphics / Low-load 2D and restore display defaults. Mirror can be disabled independently of reverse camera. No changes to collision geometry, materials or physics.
- Five-step controls practice on the endless road: drive, brake, reverse, change direction and brake to rest, then review real recorded signed velocity.
- Performance on NSW DoE school hardware still requires an on-device pilot.

## Release 3.1
- Revised right-hand-drive cockpit with live metric speed, distance, recording clock and pedal input.
- Direction-aware dry-day sky and softer procedural ground and road textures.
- 600 illustrative roadside trees, which respect road and building clearance checks and the roadside detail toggle.
- 10 m visual reference marks along the flat endless test road.
- Fixed 60 Hz physics and 10 Hz data recording retained; original collision geometry, navigation graph and all v3.0 campaign chapters preserved.

The scene is stylised and is not a surveyed reconstruction, and the GPS is not a real-world navigation tool. Before publishing publicly, retain the attributions and review the source licence notices.
