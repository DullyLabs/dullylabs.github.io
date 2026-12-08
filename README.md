# Dully Labs website

Static home for Dully Labs apps. Each app lives under its own directory, with Weekly Pulse at `/weeklypulse/`.

The repository is intentionally dependency-free and can be served directly by GitHub Pages.

## Local preview

```sh
python3 -m http.server 4173
```

Then open `http://localhost:4173`.

## Homepage

`index.html` is self-contained (inline styles and script) and was designed with Juice (tryjuice.ai). To add or remove an app, add or delete its `a.project-link` block; nothing else depends on how many there are. Other pages use `assets/home.css` and `assets/theme.js`.

The share card (`assets/img/og.png`) is rendered from `og.html`; the comment at the top of that file has the headless Chrome command to regenerate it.

## Notes

Long-form write-ups live under `notes/`, one folder per note with its own
`index.html` and images. They reuse `assets/home.css` plus `notes/notes.css`.
To add one, copy an existing note, update its canonical URL, Open Graph tags and
JSON-LD, and list it (newest first) in `notes/index.html`.
