# LinkedIn cover

The four X covers (`../x-cover/`) redrawn for a LinkedIn banner: 1584×396 HTML, saved as 3168×792 PNGs. LinkedIn's profile photo is larger and covers the lower left third, so every cover keeps its words right of 420px. `base.css` takes the X styles and changes only the size.

| File | What it shows | Scheme |
| --- | --- | --- |
| `a` | "Computers took too much of our day. I want them to give it back." with the block cursor | light |
| `b` | the command bar with `:q` typed in | dark |
| `c` | the three "building toward" goals as tiles | light |
| `d` | the favicon's prompt beside a few of the site's keys | dark |

To change one, edit its HTML, then run `node social/render.mjs`.
