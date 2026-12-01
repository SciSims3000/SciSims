# SciJigsaw v1.1.0

Buildless, browser-local science jigsaw activity. Open `index.html` through GitHub Pages. Uses the shared SciSims navigation and no external artwork or runtime dependencies.

## Release

- Classic and Mystery modes, three original science schematics (Solar System, animal cell and water cycle), local teacher image uploads.
- 6, 12, 24 or 48 matching interlocking pieces with free pointer dragging, touch pointer capture/cancellation, tolerance-based snapping and keyboard movement.
- Mystery conceals the topic and reference, releases an initial 10% then approximately 20% of pieces per step, and supports predictions, discussion prompts and downloadable notes.
- Hints, undo, explicit assisted solution reveal, move count, completion timer, reference image, theme preference, fullscreen and view enlargement.
- Embedded teacher guide at `#guide`. No uploaded images or notebook text leave the browser; notes clear on a new puzzle or reload.

## Verification and provenance

26 local integration assertions passed for difficulty counts, complementary edges, bounds, mystery concealment/release, notebook recording, hint/undo, touch-pointer snap/cancel and solution/undo. Drawing was stubbed in these checks, so they do not establish native device input or rendering correctness.

Browser checks covered rendered interlocking pieces, classic hint/undo/reference/theme controls, keyboard movement, mystery reveal progression prediction recording, complete-image discussion, teacher-guide navigation and a 390px mobile layout. Fullscreen correctly showed its fallback in the embedded browser, which does not allow fullscreen. Native mouse/touch drag verification was limited by the computer-control connection. Physical touchscreen testing remains outstanding.

The original `/mnt/data/SciJigsaw.html` attachment from the earlier ChatGPT conversation was unavailable. This implementation reconstructs its documented v1.0.0 feature set; exact source-level preservation could not be verified.

Indexes: main catalogue, Stage 4 and Stage 5 shared tools, Stage 6 game links, Teacher Tools. This is a general reasoning activity, with no invented syllabus-module mappings.
