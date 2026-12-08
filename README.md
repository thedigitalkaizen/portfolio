# Hanif Shaikh — portfolio

Static site, no build step. Deployed with GitHub Pages from `main` (root).

- Edit content (projects, case study, reels, chapters, tools) in the DATA block at the top of `js/main.js`.
- Styles: `css/style.css`. Page structure and the four film scenes: `index.html`.
- Media lives in `media/`. Lead Ops screens are blurred copies — never add unblurred CRM screens.
- The scroll film (`media/film.mp4`) is encoded with a keyframe every 4 frames so scrubbing is smooth:
  `ffmpeg -i in.mp4 -an -vf scale=540:960 -c:v libx264 -crf 30 -g 4 -pix_fmt yuv420p -movflags +faststart media/film.mp4`

Preview locally: `node dev/serve.cjs` → http://localhost:5210
