# Michelle Wang — Portfolio

Plain HTML/CSS/JS site, hosted free on GitHub Pages. No build step, no frameworks.

## Add a new project (2 steps)

1. Make a folder `projects/<project-id>/` and drop in the photos, short clips and PDFs.
   Name the main photo `cover.jpg` and it becomes the card image.
2. Open `data/projects.js`, copy the **TEMPLATE** block at the bottom, paste it into the list, and fill it in. Set `category` to `"research"`, `"internship"` or `"project"` to choose which homepage section it goes in.

Refresh the page and it's there, with its own page at `project.html?id=<project-id>`.

## Media

| What | How |
|---|---|
| Photo | `{ type: "image", src: "projects/x/photo.jpg", caption: "..." }` |
| Short clip (< ~50 MB) | `{ type: "video", src: "projects/x/clip.mp4", caption: "..." }` |
| Long video | Upload to YouTube as **Unlisted** → `{ type: "youtube", id: "VIDEO_ID" }` |
| Google Drive video | Share as "Anyone with the link" → `{ type: "drive", id: "FILE_ID" }` |
| PDF | `{ type: "pdf", src: "projects/x/poster.pdf", caption: "..." }` |
| Link button | `{ type: "link", url: "https://github.com/...", label: "Code" }` |

The YouTube ID is the part after `watch?v=`. The Drive file ID is the long part in `drive.google.com/file/d/<FILE_ID>/view`.

**Size tips:** GitHub rejects files over 100 MB, and the whole site should stay under ~1 GB.
Resize photos to about 1600 px wide (JPG or WebP). Put anything longer than a short clip on YouTube.

## Other edits

- Name, intro, links, publications → `data/site.js`
- Headshot → `assets/img/headshot.jpg`
- Resume → replace `files/resume.pdf` (keep the same name)
- Colors and fonts → top of `assets/css/style.css`

## Preview on your computer

Just double-click `index.html`. (PDF and video previews work best through a local server:
`python3 -m http.server` in this folder, then open http://localhost:8000.)

## Put it online (GitHub Pages)

1. Create a repo named **`Michellewang375.github.io`** on GitHub.
2. Upload everything in this folder (or `git push` it).
3. Repo → **Settings → Pages** → Source: *Deploy from a branch* → `main` / `root` → Save.
4. In a minute it's live at **https://michellewang375.github.io**.

Every later change is just: edit → commit → push.
