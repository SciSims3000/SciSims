# Recent simulation additions

The home page “Last 10 sim pages created” is a site-wide launch list, not the visitor's “Recently opened” history. It includes catalogue-listed simulations, games and interactive teacher tools (consistent with the previous list), but not document-only teacher guides, worksheets, iframe modules or other companion assets.

The catalogue entries do not consistently carry first-creation dates. The seed records in [the recent-addition data](../shared/scisims-recent-additions.js) use UTC committer timestamps of the first launch-page additions on main. To reproduce the audit:

```sh
git log main --since=2026-11-24T08:44:00Z --diff-filter=A \
  --date=iso-strict --format='%h %cd %s' --name-only -- '*.html'
git log main --follow --diff-filter=A -- path/to/index.html
```

Compare a candidate with its previous names and catalogue paths before counting it as new: files moved or renamed, and existing simulations receiving expanded content or version updates, are not second launches. The interactive Class hub is a distinct new tool; the teacher-guide directory and the Class hub’s embedded module pages are not separate candidates.

| Sydney date | Launch | First addition |
| --- | --- | --- |
| 5 December 2026 | How Many Folds? | [350040b](https://github.com/SciSims3000/SciSims/commit/350040b) |
| 3 December 2026 | Algebra Builder | [552fbf2](https://github.com/SciSims3000/SciSims/commit/552fbf2) |
| 2 December 2026 | Random Name Selector | [2565e3e](https://github.com/SciSims3000/SciSims/commit/2565e3e) |
| 1 December 2026 | SciJigsaw | [990143b](https://github.com/SciSims3000/SciSims/commit/990143b) |
| 28 November 2026 | Microscope Measurement Lab, Separation Challenge, Heat Transfer House, Sampling and Bias Lab | [fbc7959](https://github.com/SciSims3000/SciSims/commit/fbc7959) |
| 26 November 2026 | SciSims Class | [84ff5e4](https://github.com/SciSims3000/SciSims/commit/84ff5e4) |
| 24 November 2026 | HSC Earth and Environmental Science Revision Engine | [7f59192](https://github.com/SciSims3000/SciSims/commit/7f59192) |

The Biology engine was introduced on the same Sydney date, [11 minutes 56 seconds earlier](https://github.com/SciSims3000/SciSims/commit/3be0115). It is retained as the first entry below the cutoff, not deleted from the catalogue. Last edits such as SciJigsaw's gallery expansion and Algebra Builder's later versions were excluded. The standalone teacher guides are not counted as simulations.

For new launches, add the catalogue entry as usual, then append a first-launch record keyed by the identical catalogue path. Rendering sorts by timestamp and then path, resolves titles and links from the catalogue and displays the ten newest records. Sydney dates are computed from the same timestamp rather than maintained as separate text.
