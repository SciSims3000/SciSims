# Science Games hub

The hub covers 64 playable entries in the SciSims repository: classroom challenges, exploration and arcade games, junior and senior revision, and separate Brain breaks and Archived games filters. The Stage 6 subject editions of Connections, Word Match, Chain Reaction and Jeopardy each have their own link. The unified Revision Hub is retained alongside the earlier standalone rounds; they use different banks or play experiences.

The source of truth for this hub is `catalogue.mjs`. It was seeded from the main catalogue’s game-labelled items, the standalone entries and course variants under `Games/`, and game-led activities under the subject, BrainBreak and TeacherSims directories. Do not add planners, marking tools, free-form concept canvases, meditation scenes or practical investigation simulations just because they are stored beside games. Keep descriptions in Australian English and use existing canonical paths.

The launcher loads the original game in a same-origin frame. Fullscreen removes the surrounding site chrome, not a game's own menus or learning controls; any finer board-only modes remain available inside the original games that support them. A viewport fallback works when the native browser API is unavailable. Leaving fullscreen does not reload the game. The “Open original” link is available for games or devices that behave differently when embedded.

Run `node --test tests/science-games-hub.test.mjs` to check the catalogue. When changing presentation behaviour, open a legacy game, a Stage 6 edition and an iframe/canvas game at desktop and mobile viewport sizes. Check the wheel with a search/category filter and reduced motion, keyboard exit and the original links.
