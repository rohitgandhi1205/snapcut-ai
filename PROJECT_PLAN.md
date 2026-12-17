# SnapCut AI — Learning and Build Plan

Updated: 16 December 2026

## Goal

Build a useful image background-removal website while learning web development and AI step by step. Keep the first version local and free to run: the image is processed by the model on this computer.

## Current progress

- [x] Python environment and FastAPI app set up.
- [x] Image upload, size/type checks, and local preview.
- [x] Validation endpoint (`POST /api/upload`), with a 10 MB limit.
- [x] Automatic local background-removal endpoint (`POST /api/remove-background`).
- [x] Compare candidate models on `photo-small.png`; choose BEN3 as the best result tested so far.
- [x] Display the backend's real transparent PNG and offer PNG download.
- [x] Show an indeterminate progress bar while the real background-removal request is running; show no invented percentage.
- [x] Verify in the browser that the progress bar appears during BEN3 processing and disappears when the real result is shown.
- [x] Download the generated PNG and confirm its RGBA alpha channel contains transparent pixels.
- [x] Run BEN3 on a second, different photo: a 2.50 MB portrait with fine hair against a light sky/background; inspect the result in the browser.
- [x] Align upload checks: the browser accepts image MIME types and files up to 10 MB; the backend confirms Pillow can read the actual image and uses matching size/invalid-image messages. Browser verification is still to do.
- [x] Initialize local Git on `main` and create the first checkpoint (`7d60231`); exclude the virtual environment, model cache, and secret environment files.
- [x] Create private GitHub repository `rohitgandhi1205/snapcut-ai` and upload the 14 tracked project files; keep local caches and environment out.
- [x] Remove manual Keep/Remove markers and brush cleanup from the interface.
- [x] Keep the BEN3 model weight in `.rembg-cache/`, excluded from source control.
- [x] Update handoff notes and verify JavaScript syntax plus a real backend result.

## How the current flow works

1. `index.html` provides the upload and result sections.
2. `app.js` checks that the selected file is an image and is no larger than 10 MB, makes a browser preview, and enables the button. `server.py` then confirms Pillow can read the actual file and checks the same size limit.
3. Clicking “Remove Background” posts the actual image to the local FastAPI server and shows a moving progress bar while waiting for its response.
4. `server.py` checks the upload again, runs BEN3 locally, and returns a transparent PNG.
5. `app.js` displays the returned PNG and converts the canvas to a downloadable PNG when asked.

## File roles

- `index.html` — page content and controls.
- `styles.css` — layout and visual appearance.
- `app.js` — upload checks, preview, API request, result display, and PNG download.
- `server.py` — local web server, image validation, and BEN3 inference endpoint.
- `requirements.txt` — Python packages needed by the project.
- `.rembg-cache/` — local model weights; ignored by `.gitignore` and not source code.
- `.gitignore` — keeps `.venv/`, Python cache, `.rembg-cache/`, and `.env` settings out of Git snapshots.
- `CHATGPT_HANDOFF.md` — resume context for this project, including another ChatGPT account.
- `PROJECT_PLAN.md` — learning/build progress and next steps.

## Tools and model in use

- Python 3.13.17 x64 in the project-local `.venv`.
- FastAPI + Uvicorn serve the page and API on `127.0.0.1:8000`; Pillow validates and reads image files.
- `rembg[cpu]` runs the BEN3 ONNX model locally. BEN3 weights (`.rembg-cache/models/ben3/ben3.onnx`, about 434 MB) are kept out of source control.
- The browser uses plain HTML, CSS, and JavaScript; it sends an image to `POST /api/remove-background` and receives a PNG.
- Git 2.56 is installed. Recent local checkpoints include `7d60231`, `6e319c0`, and `28c9620`; the local branch is `main`, and `origin` points to `https://github.com/rohitgandhi1205/snapcut-ai.git`.
- The private GitHub repository currently has a 14-file snapshot on `main`, uploaded through the signed-in browser. `.venv/`, `.rembg-cache/`, `__pycache__/`, and `.env` files were not uploaded.
- The browser upload created a GitHub snapshot commit separate from the local history. The local Git credential helper had no usable saved sign-in, and no password/token was read or saved. Sync changed SnapCut files and notes to the private repo through the signed-in browser after each project task; do not try a command-line push until the histories are reconciled.
- Latest feature code was synced to GitHub commit `a5477e4` (`Align image upload validation and errors`). The pause/handoff details are being added to the notes now. Local Git still ends at `28c9620`; a commit attempt was blocked when the workspace denied `.git/index.lock`, so the current feature and note edits remain uncommitted locally.
- The user wants SnapCut source and planning notes updated in the private repo as development continues. This applies to this project only; never include credentials, `.env`, `.venv`, or model cache.
- Keep the model comparison decision: BEN3 looked best so far on the butterfly/flower sample; manual brush cleanup and fake outputs are unwanted.

## Next small step

Next small step: verify the updated messages in the browser, one case at a time: a readable image, a file over 10 MB, and an invalid or unsupported image. Do not add before/after comparison, manual cleanup, or fake results.

## Later learning steps

The YouTube course introduces UI building, GitHub, local development, external services, deployment, database, and payments. SnapCut uses a different stack and BEN3 model, so follow the course ideas while keeping this project’s working FastAPI + plain HTML/CSS/JavaScript setup.

1. Finish reliable local behavior: consistent upload validation, clear errors, and understanding the browser-to-FastAPI request/response.
2. Add a beginner-friendly `README.md` with setup/run instructions; keep each project change in local Git and sync it to the private GitHub repo.
3. Learn the front end and backend through small changes, then add basic automated checks and safer upload handling.
4. Deploy only after the local app is stable; learn what changes when the BEN3 model runs on a hosted server (cost, memory, speed, and privacy).
5. Add a database only when SnapCut needs to save user accounts or job history. Add credits/payments after there is a working deployed product and a clear reason to charge.

Suggestion: use the course’s GitHub and deployment chapters as learning references, but defer its payment, credit, and database features. They are not needed for today’s local background-removal app and would add several new ideas at once.

## Current limitations

- BEN3 is the best automatic option tested so far, not a guarantee that every image will have perfect edges.
- This is a local learning setup; model weights must be available on the computer that runs the server.
- Review BEN3 model/repository license terms before commercial use.


## Current learning status — 16 Dec 2026

- The local README.md is added, and the user confirms its startup steps work.
- The browser → FastAPI → BEN3 → PNG request flow has been explained.
- Skip responsive design. Keep BEN3 automatic; do not add manual cleanup, fake output, or before/after comparison.
- Local and GitHub commit histories are separate. Do not force-push or reset. Next: make GitHub sync reliable, then prepare for deployment (do not deploy yet).


## Sync confirmed and next learning step — 16 Dec 2026

- GitHub `main` now contains the project status update, handoff preferences, and README, committed through the signed-in browser.
- Local `main` is still separate at `28c9620`; the CLI fetch did not finish. No force-push, reset, or local history rewrite was done.
- The next course-aligned task is deployment readiness for FastAPI + local BEN3. First learn the host requirements and constraints; do not deploy or select a paid service yet.
- Skip responsive design as requested.


## Git sync and next learning step — 16 Dec 2026

- A read-only `git fetch origin` succeeded. Remote `main` is `d8c1b4a`; local `main` has 3 commits, remote has 9, and they have no common ancestor. No push, merge, reset, or history rewrite was done.
- Local source files `app.js`, `index.html`, and `server.py` match the GitHub versions. README is tracked on GitHub; local README is untracked. Keep `output/`, credentials, `.env`, `.venv`, and `.rembg-cache` out of the repository.
- GitHub notes are being updated through its signed-in browser editor while local history remains untouched. Do not push local `main` until there is a safe history reconciliation plan.
- Next step: deployment readiness for FastAPI + local BEN3. Learn the hosting requirements and limits only; do not deploy or select a paid service. Skip responsive design.


## Online readiness — review only

- Local start command in `README.md` uses auto-reload for development; production start settings are not defined yet.
- BEN3 is about 434 MB, stored outside GitHub in `.rembg-cache/`, and loads on the first background-removal request. If missing, it can be downloaded into the cache.
- Before deployment, check server memory and processing power, model storage, the 10 MB upload limit, enough processing time, and the image privacy policy.
- No hosting service has been selected and the app has not been deployed.


## User's public-launch goal — 16 Dec 2026

- The user wants to use SnapCut personally first, then aim for a public launch without charging users.
- Planned image library: save uploaded and processed images, view them, update them, and delete them. Clarify what “update” means before building it.
- In the reference video, Cloudinary is used for image hosting; Supabase is used for database, credits, and account/settings data; n8n + ClipDrop power the image-processing flow. SnapCut currently uses FastAPI + local BEN3; keep that stack unless the user later chooses a change.
- Free public use is the goal, but storage and processing may have limits. Check those before choosing or deploying; do not promise unlimited free use.


## Image-library replacement rule — 16 Dec 2026

- The user clarified that updating an image means uploading a new original, running BEN3 again, and replacing the original and processed output together in the same image entry.
- Keep both files linked to one database record. Store the image files in file storage; keep their details and file references in the database. Decide how to handle the old files before implementation.


## Safe image replacement rule — 16 Dec 2026

- Upload and process the new image before changing the saved entry. If upload or BEN3 processing fails, keep the old original and result available.
- After the new original and result are safely stored and the database entry points to them, remove the old files so they do not continue using storage.


## Public user image library and admin access — 16 Dec 2026

- Automatically save each user's original upload and real BEN3 output as a linked pair, with an image record owned by that user.
- Add a homepage Admin button leading to a protected admin area. Require admin sign-in and check permission on the server for every view, replace, and delete request. Hiding the button is not security; never put database admin secrets in browser code.
- Admin actions: view stored image records, replace a pair by uploading a new original and processing it with BEN3, and delete a record. If new validation or processing fails, retain the old pair.
- Before permanent storage, stage uploads temporarily, allowlist image formats, check actual content and size, safely decode, run antivirus scanning if available, and re-encode supported images. No scan can guarantee a file is fully virus-free; do not make that promise.
- Protect each user's images from other users and define image retention/deletion rules. Database, file-storage service, and antivirus tool are not chosen. No app code or database has been changed for this plan yet.


## Current access, privacy, and learning goal — 16 Dec 2026

- The user confirms that real users' original uploads and genuine BEN3 outputs should be saved as a linked pair, with a database record created after successful processing. Tell users clearly before upload that both images are saved, who can view them, and how deletion works.
- SnapCut is for personal learning and selected users through a hosted link, not an open public service. A link can be forwarded, so protect access with sign-in or another suitable access gate before selected users can upload.
- Use sample images separately to learn CRUD first. Build view, replace (new original + new BEN3 output in the same record), and delete on sample records, then apply the same steps to real-user records with strict access checks. A failed replacement must leave the old image pair untouched.
- Add an Admin entry and protected admin area. Require admin sign-in and check permission on every server request. Restrict real user images to the image owner and authorized admin. Clearly explain retention and delete both image files and the database record when deletion is requested.
- Before permanent storage, check actual image content and size, safely decode/re-encode, and use antivirus scanning if available. Do not promise 100% virus-free files.
- Free hosting is required but not guaranteed to support BEN3. The model is about 434 MB; free services can have compute limits, sleep, and erase local files on restart. Check current limits and test before choosing a provider. No provider is selected and nothing is deployed.
- Learning order: local CRUD with sample images; real-user image storage with privacy/access safeguards; access gate for selected users; review free-hosting/BEN3 limits; deploy only after protected testing. Skip responsive design and credits/payments. Teach one small step at a time in simple Hindi/simple English, list files before edits, and suggest one copy-paste prompt.
- No code, database, hosting provider, or deployment has been changed for this direction.


## Shared image library decision — 16 Dec 2026

- Sample images and real users' images will use the same image library and the same view, replace, and delete controls. Tag each record as Sample or User and attach an owner. Admin can manage both types; each user can access only their own images.
- Build and learn the shared CRUD on sample records first, then enable it for real-user pairs with the same controls and strict access checks.
- Next small step: plan a sample record with original file, BEN3 output, filename/date, Sample/User label, and owner.


## Link-only visitor access — 16 Dec 2026

- No end-user accounts, passwords, or login. Visitors use the hosted link; anyone who gets it can open it and may forward it, so the link does not restrict access. Keep the site unlisted.
- Separate Admin sign-in protects the shared Sample/User image library and its CRUD. Visitors see their current result, not the saved library.
- Save each real original with its genuine BEN3 output and explain storage/deletion to visitors. Without end-user login, do not claim verified image ownership or per-user history.
- Next: plan a sample record with original, output, filename/date, and Sample/User label. No code, database, or hosting changes in this decision.
- This latest choice supersedes earlier notes in this file about a selected-user access gate, end-user ownership, or per-user image access: none is planned while there is no end-user login.


## SQLite foundation — 17 Dec 2026

- FastAPI now initializes a local SQLite file at `data/snapcut.db` on startup using the built-in Python `sqlite3` module.
- The empty `image_records` table is ready for id, original filename/path, BEN3 output path, Sample/User label, and creation time. It has no owner field because visitors do not sign in.
- The `data/` folder is excluded from GitHub. This first step does not save images or add CRUD/UI. The upload, BEN3 processing, and page design are unchanged.
- Next small step: add a backend operation to create a Sample row; do not build the Admin screen or image storage yet.

## Sample record starter — 17 Dec 2026

- FastAPI startup now creates one starter Sample database row for the existing photo-small.png, if it is not already present. It stores the existing relative original path; processed_path stays empty until a real BEN3 output is saved.
- This references the existing image; it does not copy or process files. No UI or CRUD route was added. Existing upload and BEN3 behavior stay unchanged.
- Next small step: save a real BEN3 output file and link it to this Sample row; no Admin UI or real-user storage in that step.
