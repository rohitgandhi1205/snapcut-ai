# SnapCut AI — Handoff Notes

## Project and working preferences

- Project folder: `C:\Users\rohit\Documents\AI FS Website Develoment YT`
- Project: beginner learning project for a local AI image background-removal website.
- Explain in simple Hinglish with enough practical detail, one small step at a time.
- Before each implementation, list the files that will change and their roles. Afterward, explain what changed and how it works.
- Do not store personal login credentials. Do not use fake AI results. The user wants automatic background removal and does not want manual brush/cleanup.
- No standing or blanket approval: act only on the work specifically requested in the current user message; ask before expanding beyond that scope.
- Keep `PROJECT_PLAN.md` updated as development and learning progress.

## Current app

- Frontend: `index.html`, `styles.css`, `app.js`.
- Backend: `server.py` (FastAPI).
- Python environment: `.venv`; Python 3.13.17 x64 was installed earlier.
- UI is served at `http://127.0.0.1:8000/`; API docs are at `http://127.0.0.1:8000/docs`.
- Upload preview accepts PNG/JPG/WebP up to 10 MB in the browser. The backend verifies image data and rejects files over 10 MB.
- Clicking “Remove Background” sends the selected image to `POST /api/remove-background` on the local server. The API uses `rembg` with the automatic `ben3` model and responds with a transparent PNG.
- While that request is waiting, the page shows an indeterminate animated progress bar; it does not invent a percentage or completion time.
- Result is shown on a checkerboard canvas and can be downloaded as PNG. There are no SAM prompt points or manual erase controls.
- BEN3 weights are stored locally at `.rembg-cache/models/ben3/ben3.onnx` (about 434 MB). `.gitignore` excludes `.rembg-cache/`.
- Git 2.56 is installed. Local repository branch `main` has its first checkpoint, `7d60231` (`Create local SnapCut baseline`). It tracks the project code, notes, resource DOCX, and sample images. `.gitignore` excludes `.venv/`, Python cache, `.rembg-cache/`, and `.env`/`.env.*` (while allowing `.env.example`). No GitHub remote is connected and nothing has been uploaded.
- The local Git author is neutral (`SnapCut Local <snapcut-local@localhost>`) and configured only in this repository; no personal email or login credential was used. Choose a GitHub-linked author email before publishing if attribution matters.
- `POST /api/upload` remains as a separate validation-only endpoint; it does not run background removal.

## Model comparison and decision

- ClipDrop sign-in caused an issue; no credentials were stored. Its hosted API was set aside.
- On the butterfly-and-flower sample `photo-small.png`, `u2netp` left a noticeable green background patch. SAM, ISNet, and full BiRefNet produced worse cutouts, often losing much of the flower.
- BEN3 was visually the best automatic local option tested so far: it preserved the butterfly and flower and reduced the green spill. The user approved continuing with BEN3 and explicitly does not want manual cleanup.
- BEN3 was also run on `amir-esrafili-eWa7clMsowo-unsplash.jpg` (2.50 MB, portrait against a light background). Browser preview showed the person, jacket, and fine hair strands preserved, with the background transparent on the checkerboard. This is a visual check, not a guarantee for every photo.
- The source video chapter mentioned ClipDrop, but the current app uses BEN3, not ClipDrop. Do not claim that BEN3 is the course video's model.
- BEN3's public model release has licensing conditions; review the official repository and model/dataset licenses before commercial use: https://github.com/PramaLLC/BEN3/blob/main/README.md

## Latest implementation and verification

- `server.py` now loads `new_session("ben3")` once and uses it for local automatic background removal.
- `app.js` was simplified to upload, validate, preview, call the backend, display a returned PNG, and download it. Keep/Remove points and erase/Reset controls were removed.
- `index.html`, `app.js`, and `styles.css` include the current processing indicator. JavaScript shows it when the request starts and hides it when the request finishes. CSS honors reduced-motion preferences.
- `styles.css` has no prompt-marker or manual-brush controls.
- The BEN3 model file was copied into the project's ignored local cache.
- Verified `app.js` syntax with `node --check`.
- Direct endpoint check with `photo-small.png` returned `image/png`, 2600×1725, RGBA, with transparent pixels.
- Browser flow was verified with `photo-small.png` (5.76 MB): preview appeared, the progress indicator was visible while processing, then it hid when the genuine BEN3 result appeared. The page reported “Background removed automatically with local BEN3.”
- Clicked “Download PNG” and opened the saved file at `C:\Users\rohit\Downloads\snapcut-background-removed.png`. Pillow confirmed PNG, RGBA, 2600×1725; alpha channel has 3,456,285 fully transparent pixels and 1,017,918 partially transparent pixels. Thus the downloaded file preserves transparency. Image viewers may show transparent areas as black depending on their background.
- The second live browser run on the portrait sample completed successfully; the checkerboard preview showed a transparent background and retained hair strands. No code or original sample image was changed during this model check.
- `TestClient` was unavailable because the environment lacks `httpx2`; browser testing verified the user-facing request/result and download flows instead.
- The temporary verification script was removed after the check.

## Suggested next step

Next: the user wants a new GitHub account and project backup. Recommend a private repository. The user must enter passwords, email verification codes, complete any CAPTCHA, and accept GitHub terms themselves; never ask them to paste credentials here. Before creating a remote or pushing, confirm repository visibility and review which tracked sample images/resource document should be uploaded. Keep `.venv/`, `.rembg-cache/` (434 MB model), and `.env` files out of GitHub. GitHub currently blocks regular Git files over 100 MiB; see https://docs.github.com/en/repositories/creating-and-managing-repositories/repository-limits.

After remote backup is settled, the next app feature can be consistent upload-format validation and clear invalid/oversized-file errors. Keep BEN3 automatic; no manual cleanup or fake output.

## Short continuation prompt

> Continue my SnapCut AI project in `C:\Users\rohit\Documents\AI FS Website Develoment YT`. Read `CHATGPT_HANDOFF.md` and `PROJECT_PLAN.md` first. I am a beginner, so explain in simple Hinglish and work one small feature at a time. BEN3 is the chosen automatic local background-removal model; do not add manual cleanup, brush editing, or fake results. Before coding, list files to change and roles; after coding, explain the result and update the planning/handoff notes with useful decisions, tools, models, and current next step. Keep the notes clear but avoid irrelevant history. Do not store personal login credentials.

## Account handoff limitation

ChatGPT account memory and chat history do not automatically transfer to another account. These files are concise handoff notes, not a verbatim copy of the full conversation. Upload them with the project files to continue elsewhere.
