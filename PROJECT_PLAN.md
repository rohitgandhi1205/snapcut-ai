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
- [x] Initialize local Git on `main` and create the first checkpoint (`7d60231`); exclude the virtual environment, model cache, and secret environment files.
- [x] Remove manual Keep/Remove markers and brush cleanup from the interface.
- [x] Keep the BEN3 model weight in `.rembg-cache/`, excluded from source control.
- [x] Update handoff notes and verify JavaScript syntax plus a real backend result.

## How the current flow works

1. `index.html` provides the upload and result sections.
2. `app.js` checks the selected file (PNG, JPG/JPEG, or WebP; maximum 10 MB), makes a browser preview, and enables the button.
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
- Git 2.56 is installed; the local `main` branch has a first checkpoint (`7d60231`). No GitHub remote is connected and nothing was uploaded.
- Keep the model comparison decision: BEN3 looked best so far on the butterfly/flower sample; manual brush cleanup and fake outputs are unwanted.

## Next small step

Next small step: prepare for GitHub safely. The user plans a new account; recommend a private repository, review the tracked images/resource document before upload, and keep `.venv/`, `.rembg-cache/`, and secrets out. Do not create the remote or upload files until the user confirms the repository visibility and is ready to sign in.

## Later learning steps

1. Understand the browser-to-FastAPI request and response.
2. Improve loading, error, and retry states.
3. Add a before/after view and accessible download behavior.
4. Learn basic automated checks and safer upload handling.
5. Only after the local version is stable, learn deployment, storage, and privacy tradeoffs.

## Current limitations

- BEN3 is the best automatic option tested so far, not a guarantee that every image will have perfect edges.
- This is a local learning setup; model weights must be available on the computer that runs the server.
- Review BEN3 model/repository license terms before commercial use.
