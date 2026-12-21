# Ahmed Waleed — portfolio site

A single-page static site. No build step, no framework, no external requests:
open `index.html` and it runs.

## See it

Double-click `index.html`, or serve the folder:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

Serving over `http://` (rather than opening the file directly) is worth it: the
video check below needs it.

## Add a screen recording

Drop the mp4 into `assets/video/` with exactly one of these names:

| Project | File to add | In place |
| --- | --- | --- |
| Real-time mask compliance detection | `assets/video/mask-compliance.mp4` | yes |
| Real-time shoplifting detection | `assets/video/shoplifting-detection.mp4` | yes |
| AI fitness coach | `assets/video/fitness-coach.mp4` | yes |

Face recognition and attendance logging, and liver cancer detection, have no
recording: each one shows a "Code on GitHub" block with a link to its public
repository instead of a video slot.

That is the whole job. The page checks for the file on load and swaps the poster
for a player; the "screen recording slot" label under the frame disappears by
itself. Nothing to edit.

Recording tips: 16:9, 30 to 60 seconds, H.264 mp4, under about 20 MB so the page
stays quick. Phone screen recordings are fine if they are landscape.

## Light or dark

The site ships two colour variants from one stylesheet. Light is the default;
the small button at the right of the top bar switches to dark and remembers the
choice in the browser. Nothing about the layout, type or content changes.

To link straight to one, add `?theme=dark` or `?theme=light` to the URL. The
palette itself is two blocks of variables at the top of `styles.css`: `:root`
for light, `[data-theme="dark"]` for dark. Change a colour there and both
variants stay in step.

## Replace a poster

The poster is what shows until the video exists. To change one, drop a 16:9
image into `assets/img/` and point the `img src` in `index.html` at it. Keep the
same filename and there is nothing to edit.

The three videos in place were taken from the demos on your own LinkedIn posts. The
two posters that remain (face recognition, liver cancer) are illustrations, not
screenshots, because those projects have no recording yet.

## Edit the words

Everything is in `index.html`, in plain order: hero, the three "what I do"
cards, the three projects, the two company projects, the GitHub list,
experience, skills, education, contact. Section labels sit in
`<p class="label">`, headings in `<h2>` and `<h3>`.

Colours and spacing are at the top of `styles.css` under `:root`.

## Put it online (free)

GitHub Pages, about five minutes:

1. Create a repository called `portfolio` on github.com (public).
2. Upload everything in this folder to it, keeping the structure.
3. In the repository: Settings → Pages → Source: "Deploy from a branch" →
   Branch: `main`, folder `/ (root)` → Save.
4. The site appears at `https://dahmanjr.github.io/portfolio/` within a minute
   or two.

A custom domain can be added later under the same Pages settings.

## What is on the page, and what is not

- Email and LinkedIn only. No phone number, by design.
- No code and no repository links on the page, as you asked. The GitHub button
  in the header and in the contact block goes to your profile.
- The three demo links go to your own LinkedIn posts.
- No metrics, no accuracy numbers, no "in production" claims anywhere: the
  project write-ups describe what the code does and what the trade-offs are.

## Still open

1. Recordings for face recognition and liver cancer. Those two show a poster with
   a labelled slot, which is honest but weaker than the real thing.
2. Your own words for the two company projects, if you want to change them.
   What is there now is drawn from your own LinkedIn posts.
3. Optional: a one-page CV as a PDF, linked from the header. Add the file and
   one button.
