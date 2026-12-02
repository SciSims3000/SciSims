# SciJigsaw v1.3.0

Buildless, browser-local science jigsaw. Open `index.html` through GitHub Pages. Uses shared SciSims navigation; artwork is original SVG and no external runtime is required.

## v1.3.0: puzzle fullscreen and science review

- Puzzle-only fullscreen gives the board and tray the available screen. Fit contains the complete workspace; zoom and edge scrolling remain available.
- Notes/reference sidebar toggle, Escape/exit controls, background focus isolation and progress-preserving exit.
- Expanded puzzle view works inside browsers that block native fullscreen.
- Corrected cell-structure containment, guard-cell boundaries and distributary connections.
- Single-slit diffraction now uses a calculated sinc-squared intensity pattern.
- Topic-specific scientific explanations, limitations and source links appear after completion. See [the full accuracy review](SCIENCE_ACCURACY.md).

## v1.2.0 improvements

- Compact, paged piece tray keeps available pieces closer to the assembly board. Pieces moved onto the board remain visible across tray pages.
- Piece labels are hidden by default. Optional shuffled letter codes and the keyboard list do not encode the completed grid order.
- Tap-to-place alternative: select a piece, then tap its intended centre on the board. Pointer dragging, keyboard movement and snapping remain available.
- Edge panning while dragging in a scrolled or enlarged workspace.
- Drafts and recorded predictions automatically saved in the latest 10 browser-local notebooks. Saved notebooks remain available after refresh or puzzle changes and can be downloaded together. If saving fails, replacing notes requires confirmation.
- Six built-in science schematics: Solar System, animal cell, water cycle, leaf stomata, diffraction pattern and river delta. Mystery reveals begin around a useful visual feature, and successive built-in mysteries avoid immediately repeating a topic.
- Correct aspect ratio for the custom-image reference overlay; updated embedded teacher guide.

## Existing features

Classic and Mystery modes; local teacher image uploads; 6, 12, 24 and 48 interlocking pieces; hints and undo; explicit solution reveal; moves and completion timer; light/dark theme; fullscreen with fallback; reference image; downloadable prediction notes.

Uploaded images are not stored or transmitted. Notebooks are stored only in this browser, without uploaded images. The activity still requires visual interpretation or a partner description; keyboard movement is not a complete nonvisual alternative.

## Validation

Run `node Games/SciJigsaw/tests/test-scijigsaw.cjs` from the repository root.

45 local assertions cover piece counts/bounds/complementary edges, mystery release and concealment, note persistence, refusal of an unsafe reset when storage is blocked, tray reachability, pointer snap/cancel, tap snapping, hint/undo and solution/undo. New checks cover fullscreen success, blocked-fullscreen fallback, preserved puzzle state, diffraction minima/symmetry and mitochondrial containment. These checks use a stub drawing surface, not physical device input.

Browser checks verified tray controls, optional labels, notebook retention across a new puzzle and refresh, the three new topics, narrow-screen layout and native pointer tap selection/placement. No browser console errors were reported. v1.3 browser checks covered puzzle-focused view on desktop and a 390px layout, board/tray fit, sidebar access, progress-preserving exit and scientific feedback. Physical touchscreen dragging and edge-panning remain device-verification limits. Fullscreen is blocked in the embedded browser; fallback messaging was checked in v1.1.0.

## Provenance and navigation

The original `/mnt/data/SciJigsaw.html` attachment was unavailable. v1.1.0 reconstructed its documented feature set; exact original-source preservation could not be verified.

Linked from the main catalogue, Stage 4/5 shared tools, Stage 6 games and Teacher Tools. This is a general reasoning activity; no unsupported syllabus-module mappings are claimed.
