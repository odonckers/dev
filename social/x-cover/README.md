# X cover

Header images for the X profile, in Calmshell (`docs/calmshell.md`): the site's fonts, colours and rust cursor. Each is 1500×500 HTML (the same four at LinkedIn's size are in `../linkedin-cover/`), saved as a 3000×1000 PNG. X's profile photo covers the bottom-left corner, so nothing sits there.

| File | What it shows | Scheme |
| --- | --- | --- |
| `a` | "Computers took too much of our day. I want them to give it back." with the block cursor | light |
| `b` | the command bar with `:q` typed in | dark |
| `c` | the three "building toward" goals as tiles | light |
| `d` | the favicon's prompt beside a few of the site's keys | dark |

`a` is the one in use, on X and atop the GitHub profile README. The site serves a copy at `/social/x-cover.png` (`public/social/`), so the profile can link it.

To change one, edit its HTML (shared styles in `base.css`), then:

```sh
node social/render.mjs   # renders the LinkedIn covers too
cp social/x-cover/a.png public/social/x-cover.png   # if a changed
```
