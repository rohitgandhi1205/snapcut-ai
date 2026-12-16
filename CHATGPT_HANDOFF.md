# SnapCut AI — Handoff Notes

## Project and working preferences

- Project folder: `C:\Users\rohit\Documents\AI FS Website Develoment YT`
- Project: beginner learning project for a local AI image background-removal website.
- Explain in simple Hinglish with enough practical detail, one small step at a time.
- Before each implementation, list the files that will change and their roles. Afterward, explain what changed and how it works.
- Do not store personal login credentials. Do not use fake AI results. The user wants automatic background removal and does not want manual brush/cleanup.
- The user wants SnapCut code and planning-note changes synced to their private GitHub repository as development proceeds, without asking separately for each upload. This ongoing permission covers this project only. Keep `.env`, `.venv/`, model weights, credentials, and unrelated files out. Do not store passwords or tokens. Ask before public sharing or expanding beyond SnapCut.
- Keep `PROJECT_PLAN.md` updated as development and learning progress.

## Current app

- Frontend: `index.html`, `styles.css`, `app.js`.
- Backend: `server.py` (FastAPI).
- Python environment: `.venv`; Python 3.13.17 x64 was installed earlier.
- UI is served at `http://127.0.0.1:8000/`; API docs are at `http://127.0.0.1:8000/docs`.
- The browser file picker accepts image MIME types up to 10 MB. The backend independently checks that Pillow can read the actual file and applies the same 10 MB limit. Unsupported/corrupt-image and oversized-file messages now match the browser wording; browser verification is pending.
- Clicking “Remove Background” sends the selected image to `POST /api/remove-background` on the local server. The API uses `rembg` with the automatic `ben3` model and responds with a transparent PNG.
- While that request is waiting, the page shows an indeterminate animated progress bar; it does not invent a percentage or completion time.
- Result is shown on a checkerboard canvas and can be downloaded as PNG. There are no SAM prompt points or manual erase controls.
- BEN3 weights are stored locally at `.rembg-cache/models/ben3/ben3.onnx` (about 434 MB). `.gitignore` excludes `.rembg-cache/`.
- Git 2.56 is installed. Recent local checkpoints include `7d60231`, `6e319c0`, and `28c9620`; the local branch is `main`, and `origin` points to `https://github.com/rohitgandhi1205/snapcut-ai.git`.
- Private GitHub repo: https://github.com/rohitgandhi1205/snapcut-ai. It contains a 14-file initial snapshot on `main` (source, notes, resource DOCX, and sample images). `.venv/`, Python cache, `.rembg-cache/` (434 MB), and `.env`/`.env.*` are excluded by `.gitignore`.
- GitHub files were uploaded through the already signed-in browser, creating a GitHub snapshot commit separate from local history. A non-interactive CLI check found no usable saved GitHub sign-in; no password/token was read or stored. After each SnapCut task, sync changed source/docs through the signed-in browser. Do not run `git push` until local and remote histories are deliberately reconciled.
- The local Git author is neutral (`SnapCut Local <snapcut-local@localhost>`) and set only in this repository.
- `POST /api/upload` remains as a separate validation-only endpoint; it does not run background removal.

## Model comparison and decision

- ClipDrop sign-in caused an issue; no credentials were stored. Its hosted API was set aside.
- On the butterfly-and-flower sample `photo-small.png`, `u2netp` left a noticeable green background patch. SAM, ISNet, and full BiRefNet produced worse cutouts, often losing much of the flower.
- BEN3 was visually the best automatic local option tested so far: it preserved the butterfly and flower and reduced the green spill. The user approved continuing with BEN3 and explicitly does not want manual cleanup.
- BEN3 was also run on `amir-esrafili-eWa7clMsowo-unsplash.jpg` (2.50 MB, portrait against a light background). Browser preview showed the person, jacket, and fine hair strands preserved, with the background transparent on the checkerboard. This is a visual check, not a guarantee for every photo.
- The source video chapter mentioned ClipDrop, but the current app uses BEN3, not ClipDrop. Do not claim that BEN3 is the course video's model.
- BEN3's public model release has licensing conditions; review the official repository and model/dataset licenses before commercial use: https://github.com/PramaLLC/BEN3/blob/main/README.md

## Latest implementation and verification

- `app.js` now accepts files whose browser MIME type starts with `image/` and uses the shared 10 MB error wording. `index.html` uses `accept="image/*"` and describes the limit without listing only PNG/JPG/WebP. `server.py` still checks the actual image with Pillow and now uses matching, plain error text for oversized and invalid/unsupported images. This code change has not yet been verified in a live browser.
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

Next small step: guide browser verification of the new messages one case at a time, starting with selecting a readable image, then an over-10-MB file and an invalid/unsupported image. Keep BEN3 automatic; do not add before/after comparison, manual cleanup, or fake output.

## Learning direction from the YouTube course

- Course themes include UI building, GitHub, local development, external services, deployment, databases, credits, and payments. SnapCut currently uses plain HTML/CSS/JavaScript + FastAPI + local BEN3, so learn the ideas without copying the course’s stack or assuming it uses BEN3.
- Recommended order: finish local upload/result/error behavior; add a simple setup `README.md`; learn small front-end/backend changes and basic checks; deploy after the local version is stable; consider database only for saved accounts/history; consider payments/credits last, only if there is a real product need.
- For a beginner, keep one small visible outcome per step and explain what the browser sends, what FastAPI does, and what the model returns. Do not add database or payment work to the current local feature stage.

## Short continuation prompt

> Continue my SnapCut AI project in `C:\Users\rohit\Documents\AI FS Website Develoment YT`. Read `CHATGPT_HANDOFF.md` and `PROJECT_PLAN.md` first. I am a beginner, so explain in simple Hinglish and work one small feature at a time. BEN3 is the chosen automatic local background-removal model; do not add manual cleanup, before/after comparison, or fake results. Before coding, list changed files and roles; after coding, explain the result, update the planning/handoff notes, and sync SnapCut source/docs to the private repo `https://github.com/rohitgandhi1205/snapcut-ai`. Keep useful tool/model decisions and next steps in the notes. Do not store credentials or include `.venv`, `.rembg-cache`, or `.env` in GitHub.

## Account handoff limitation

ChatGPT account memory and chat history do not automatically transfer to another account. These files are concise handoff notes, not a verbatim copy of the full conversation. Upload them with the project files to continue elsewhere.
