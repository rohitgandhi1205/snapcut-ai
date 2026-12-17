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

- `app.js` uses the browser MIME type when available, but allows a blank MIME type to proceed to the browser preview and server checks. `index.html` uses `accept="image/*"` and describes the limit without listing only PNG/JPG/WebP. `server.py` checks the actual image with Pillow. The browser and backend use the same 10 MB and unsupported/invalid-image messages. This code change has not yet been verified in a live browser.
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

## Pause and account handoff — 16 December 2026

- The user paused implementation here to continue from another ChatGPT account. Do not make another feature change until they ask to continue.
- Current feature files (`app.js`, `index.html`, `server.py`) and planning/handoff notes were synced to the private GitHub repo. Code commit on GitHub: `a5477e4` (`Align image upload validation and errors`). The latest pause details in this handoff still need syncing as a follow-up notes commit.
- Local Git's latest commit remains `28c9620`. A local commit attempt failed because the workspace denied creating `.git/index.lock`; the current project edits remain uncommitted locally. The five modified files are `app.js`, `index.html`, `server.py`, `PROJECT_PLAN.md`, and `CHATGPT_HANDOFF.md`. The current folder contents include the code feature; GitHub has the feature code too. Do not push until local and remote histories are reconciled.
- On resuming, start with browser verification only: use a readable image; then, in later small steps, check an over-10-MB file and an invalid/unsupported image. Confirm the visible messages match the notes. The current implementation has not had live browser verification.

## Learning direction from the YouTube course

- Course themes include UI building, GitHub, local development, external services, deployment, databases, credits, and payments. SnapCut currently uses plain HTML/CSS/JavaScript + FastAPI + local BEN3, so learn the ideas without copying the course’s stack or assuming it uses BEN3.
- Recommended order: finish local upload/result/error behavior; add a simple setup `README.md`; learn small front-end/backend changes and basic checks; deploy after the local version is stable; consider database only for saved accounts/history; consider payments/credits last, only if there is a real product need.
- For a beginner, keep one small visible outcome per step and explain what the browser sends, what FastAPI does, and what the model returns. Do not add database or payment work to the current local feature stage.

## Short continuation prompt

> Continue my SnapCut AI project in `C:\Users\rohit\Documents\AI FS Website Develoment YT`. Read `CHATGPT_HANDOFF.md` and `PROJECT_PLAN.md` first. I am a beginner, so explain in simple Hinglish and work one small step at a time. BEN3 is the chosen automatic local model; do not add manual cleanup, before/after comparison, or fake results. Current pause point: image-format/10 MB validation and matching error-message code is in `app.js`, `index.html`, and `server.py`, synced to private GitHub commit `a5477e4`; live browser verification is still pending. First guide me through checking one readable image, then wait before moving on to the oversized/invalid cases. Update and sync the notes after this handoff status. Do not store credentials or include `.venv`, `.rembg-cache`, or `.env` in GitHub. Do not push local Git until its history is reconciled with the GitHub snapshot.

## Account handoff limitation

ChatGPT account memory and chat history do not automatically transfer to another account. These files are concise handoff notes, not a verbatim copy of the full conversation. Upload them with the project files to continue elsewhere.


## Current instructions and status — 16 Dec 2026

- Teach as a beginner in natural Hinglish/simple English. Use one small step at a time, list file roles before edits, explain the code after, and suggest one copy-paste prompt for each next task.
- Skip responsive-design work. BEN3 automatic only; no manual cleanup, fake results, or before/after comparison.
- The user confirms README startup steps and project testing work. The browser → FastAPI → BEN3 → PNG flow has been explained.
- The video order is planning/UI → GitHub/local setup → upload debugging → backend API/AI → deployment → payments/database. SnapCut already uses local FastAPI + BEN3 instead of video n8n + ClipDrop.
- GitHub main history is separate from local main. Plan status was updated in commit 7049f78. Do not force-push or reset. Continue with safe sync, then deployment readiness; do not deploy yet. Exclude output/, credentials, .env, .venv, and .rembg-cache.


## Current continuation status — 16 Dec 2026

- GitHub `main` has the latest `README.md`, `PROJECT_PLAN.md`, and `CHATGPT_HANDOFF.md` updates, committed through the signed-in browser. The repo history remains separate from local `main` at `28c9620`; CLI fetch did not finish. No force-push/reset was done.
- `output/` contains account-transfer PDF files and was not uploaded. Secrets, `.env`, `.venv`, and `.rembg-cache` were not uploaded.
- The next step is deployment readiness for FastAPI + local BEN3: learn hosting needs and limits without deploying or choosing a paid service. Skip responsive design.


## Git history audit — 16 Dec 2026

- A read-only `git fetch origin` succeeded; GitHub `main` is `d8c1b4a`. Local `main` has 3 commits and GitHub `main` has 9, with no common ancestor. No merge, push, reset, or history rewrite was done.
- Local `app.js`, `index.html`, and `server.py` match the GitHub source. The local `README.md` is untracked; GitHub already has its README. Local plan/handoff files have edits; `output/` contains account-transfer files and stays out of GitHub.
- Treat GitHub `main` as the shared copy for browser-based updates for now. Keep the local history intact; do not push until a deliberate, safe reconciliation plan is ready.
- Next learning step: deployment readiness for FastAPI + local BEN3, with no deployment or paid-host choice yet.


## Updated learning and language preference — 16 Dec 2026

- Write in simple Hindi and simple English. Avoid difficult Hindi, heavily mixed Hinglish, and long technical explanations.
- The user wants to learn vibe coding and use AI to build the website, not study coding internals or detailed technical flows. Keep technical notes short and explain only what helps with the current step.
- Teach one small step at a time: explain what to ask AI, help review the result, and describe what should visibly change. Suggest one clear copy-paste prompt for the next step.


## Online readiness checkpoint — 16 Dec 2026

- Local app start is documented in `README.md`; that command is for development and uses auto-reload. A production start setting is not defined yet.
- BEN3 is about 434 MB, stays outside GitHub in `.rembg-cache/`, and loads on the first background-removal request. If the model is missing, it can be downloaded into the cache.
- Before deployment, check server memory and processing power, model storage, the 10 MB upload limit, enough processing time, and the image privacy policy.
- No hosting service has been selected and the website has not been deployed.


## User's launch goal and image-library request — 16 Dec 2026

- User wants to use SnapCut personally first, then aim for a public launch without charging users.
- Future feature: save uploaded and processed images, view, update, and delete them. Clarify what “update” means before implementation.
- Course map: Cloudinary for image hosting; Supabase for database, credits and account/settings data; n8n + ClipDrop for the video's processing flow. SnapCut uses FastAPI + local BEN3; do not replace the stack automatically.
- Free public use is the goal, not a promise of unlimited hosting, storage, or processing. Check limits before choosing a service or deploying.


## Image-library replacement rule — 16 Dec 2026

- The user clarified that updating an image means uploading a new original, processing it again with BEN3, and replacing the original and processed output together in the same image entry.
- Keep both files linked to one database record. Store image files in file storage; keep their details and file references in the database. Decide how to handle the old files before implementing replacement.


## Safe image replacement rule — 16 Dec 2026

- Save and process a new original/output pair before changing the saved image entry. If upload or BEN3 fails, keep the old pair and record unchanged.
- Once the new pair is safely stored and the record points to it, remove the old files to avoid wasting storage.


## Public user image library and admin access — 16 Dec 2026

- Each user's original upload and real BEN3 output should be saved as a linked pair, with the image record owned by that user.
- Add a homepage Admin button to a protected admin area. Require admin sign-in and check permission on the server for every view, replace, and delete request. A hidden button is not security; do not put database admin secrets in browser code.
- Admin can view, replace, and delete image records. Replacement means upload a new original, process it with BEN3, and update the same record with the new original/output pair. Keep the old pair if validation or processing fails.
- Before permanent storage, use temporary staging, allowlisted image formats, actual content/size checks, safe decoding, antivirus scanning if available, and image re-encoding. No scan guarantees a file is fully virus-free.
- Protect images from other users and define retention/deletion rules. Database, file storage, and malware scanner are not selected. No code/database/provider changes have been made for this plan yet.


## Current continuation and user-image storage direction — 16 Dec 2026

- The user confirms real users' original uploads and genuine BEN3 outputs must be saved as a linked pair, with a database record created after successful processing. Explain storage, access, and deletion to users before upload. This corrects any prior note that suggested deleting all real-user images after processing.
- The site will be hosted for selected users through a link, not opened as a public service. Because links can be forwarded, add sign-in or another suitable access gate before accepting real images. Keep each user's images limited to that user and authorized admin.
- Use sample images separately to learn CRUD first. Practice view, replace (new original + BEN3 output in the same record), and delete. Later apply it to real-user records. A failed replacement keeps the old pair.
- Admin area: homepage entry, admin sign-in, and server-side permission checks for every view/update/delete operation. Add clear retention rules and delete both stored files and the database entry on request. Validate actual content and size, safely decode/re-encode, and scan for malware if available; never promise a perfect virus-free guarantee.
- Free hosting is required but not guaranteed for BEN3. The model is about 434 MB; free plans may sleep, limit processing, or erase local files after restart. Check current limits and test before choosing. No host is selected and no deployment has happened.
- Next: plan one local sample-image record (original, output, filename/date), then build sample CRUD one small feature at a time. Later add real-user storage, selected-user access protection, and free-host readiness before deployment. Skip responsive design and credits/payments. Teach with simple Hindi/simple English, file roles before code, short explanation after, and one copy-paste prompt.
- No app code, database, host, or deployment has been changed for this plan.


## Shared CRUD clarification — 16 Dec 2026

- Sample images and real users' images will use the same image library and the same view, replace, and delete controls. Tag each record as Sample or User and attach an owner. Admin can manage both types; each user can access only their own images.
- Build and learn the shared CRUD on sample records first, then enable the same controls for real-user image pairs with strict access checks.
- Next: plan a sample record with original file, BEN3 output, filename/date, Sample/User label, and owner.


## Link-only access decision — 16 Dec 2026

- No end-user accounts, passwords, or login are planned. Visitors use the hosted link; anyone who receives it can open it and may forward it. The link does not restrict access, so keep the site unlisted and do not describe it as selected-user-only.
- This supersedes earlier notes about an end-user access gate, owner field, or per-user image access/history. Without end-user login, do not claim verified ownership.
- Keep a separate protected Admin sign-in for the shared Sample/User image library and CRUD. Visitors see their current result; the saved library is Admin-only.
- Save each real original with its genuine BEN3 output and tell visitors clearly about storage and deletion.
- Next: plan one sample record with original, output, filename/date, and Sample/User label. No code, database, or hosting changed in this decision.


## SQLite setup — 17 Dec 2026

- Project files now include `database.py` (built-in SQLite setup); FastAPI calls it at startup through `server.py`. It creates `data/snapcut.db` and an empty `image_records` table.
- Fields: id, original filename/path, processed output path, Sample/User label, and created time. No owner field because visitor accounts are not used.
- `.gitignore` keeps `data/` (including the database itself) out of GitHub. The database foundation does not yet save uploaded images or add a CRUD screen. UI and BEN3 behavior remain unchanged.
- Next: add one backend operation to create a Sample row. Do not implement image saving or Admin UI in that step.

## Sample record starter — 17 Dec 2026

- User resumed and asked for the small Sample-record step.
- database.py now inserts one Sample row for the existing photo-small.png when FastAPI initializes the database, if it is not already present. It stores the relative original path and leaves processed_path empty until a genuine BEN3 output is saved. Repeated startup should not create duplicates.
- This does not copy or process images, change the page, add CRUD routes, or affect BEN3 behavior. The local database file is created at the next app startup; it was not present before this change.
- No tests were run, per the project preference not to repeat tests unless requested.
- Next small step: save a real BEN3 output file and link its path to this Sample row. Keep it backend-only; no Admin UI or real-user image saving yet.
