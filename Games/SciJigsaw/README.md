# SciJigsaw v1.4.0

Buildless, browser-local science jigsaw. Open `index.html` through GitHub Pages. Uses shared SciSims navigation; artwork is original SVG and no external runtime is required. Keep the local image-library.js file alongside index.html.

## v1.4.0: 36-image library

- Expanded from six to 36 original science illustrations, with six images in each of Space, Biology, Chemistry, Physics, Earth Science and Ecology.
- Searchable thumbnail gallery; selecting an image starts a Classic puzzle.
- Collection filtering for both Classic selection and random Mystery Mode. The gallery is disabled during a mystery to avoid exposing possible answers.
- Every image has its own discussion prompt, model limitations, source link and initial reveal focus.
- Fixed horizontal reachability at 200% zoom with the fullscreen notes panel open.
- Preserved uploads, notebook saving, classic controls, keyboard/tap/drag support and all difficulty levels.

### New images

- **Space:** Moon phases, Lunar eclipse, Solar eclipse, Spiral galaxy, Comet and tails.
- **Biology:** Plant cell, Neuron, Lung alveoli, DNA base pairs.
- **Chemistry:** Water molecules, Ionic crystal slice, Metallic bonding model, States of matter, Filtration apparatus, Paper chromatography.
- **Physics:** Bar magnet field, Refraction at water, Converging lens rays, Closed lamp circuit, Convection in a liquid.
- **Earth Science:** Volcano cross-section, Divergent plate boundary, Sedimentary layers, Meandering river.
- **Ecology:** Grassland food web, Coral reef habitat, Pond ecosystem, Insect pollination, Fungi and decomposition, Carbon cycle pathways.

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

163 local assertions cover piece counts/bounds/complementary edges, mystery release and concealment, note persistence, refusal of an unsafe reset when storage is blocked, tray reachability, pointer snap/cancel, tap snapping, hint/undo and solution/undo. New checks cover fullscreen success, blocked-fullscreen fallback, preserved puzzle state, diffraction minima/symmetry and mitochondrial containment. The expansion checks all 36 artwork paths, catalogue/note completeness, six images per collection and collection-restricted mysteries. These checks use a stub drawing surface, not physical device input.

Browser checks verified tray controls, optional labels, notebook retention across a new puzzle and refresh, the three new topics, narrow-screen layout and native pointer tap selection/placement. No browser console errors were reported. v1.3 browser checks covered puzzle-focused view on desktop and a 390px layout, board/tray fit, sidebar access, progress-preserving exit and scientific feedback. Physical touchscreen dragging and edge-panning remain device-verification limits. Fullscreen is blocked in the embedded browser; fallback messaging was checked in v1.1.0.

## Provenance and navigation

The original `/mnt/data/SciJigsaw.html` attachment was unavailable. v1.1.0 reconstructed its documented feature set; exact original-source preservation could not be verified.

Linked from the main catalogue, Stage 4/5 shared tools, Stage 6 games and Teacher Tools. This is a general reasoning activity; no unsupported syllabus-module mappings are claimed.

All 30 new SVG files passed XML validation. Browser review confirmed 36 loaded thumbnails, all six collections, search including no-result state, image selection and filtered Mystery Mode. The fullscreen zoom fix was checked with the side panel open.
