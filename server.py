import logging
import os
from functools import lru_cache
from io import BytesIO
from pathlib import Path

from fastapi import FastAPI, File, HTTPException, UploadFile
from fastapi.responses import FileResponse, Response
from PIL import Image, UnidentifiedImageError

from database import initialize_database


PROJECT_DIR = Path(__file__).resolve().parent
os.environ.setdefault("REMBG_HOME", str(PROJECT_DIR / ".rembg-cache"))

from rembg import new_session, remove


app = FastAPI(title="SnapCut AI API", version="0.1.0")
logger = logging.getLogger(__name__)


@app.on_event("startup")
def prepare_local_database():
    """Prepare the local SQLite file before serving requests."""
    initialize_database()


@app.get("/", include_in_schema=False)
def serve_homepage():
    return FileResponse(PROJECT_DIR / "index.html")


@app.get("/styles.css", include_in_schema=False)
def serve_stylesheet():
    return FileResponse(PROJECT_DIR / "styles.css")


@app.get("/app.js", include_in_schema=False)
def serve_javascript():
    return FileResponse(PROJECT_DIR / "app.js")


@app.get("/api/health")
def health_check():
    """Return a small status response so we can confirm the backend is running."""
    return {"status": "ok", "message": "SnapCut backend is running"}


MAX_IMAGE_SIZE = 10 * 1024 * 1024  # 10 MB, measured in bytes


async def read_validated_image(file: UploadFile):
    """Read an upload within the size limit and verify it is a real image."""
    image_bytes = await file.read(MAX_IMAGE_SIZE + 1)
    await file.close()

    if len(image_bytes) > MAX_IMAGE_SIZE:
        raise HTTPException(status_code=413, detail="Image must be 10 MB or smaller.")

    try:
        with Image.open(BytesIO(image_bytes)) as image:
            image_format = image.format
            image.verify()
    except (UnidentifiedImageError, OSError, ValueError):
        raise HTTPException(
            status_code=415,
            detail="This image format is not supported or the file is invalid.",
        ) from None

    return image_bytes, image_format


@lru_cache(maxsize=1)
def get_removal_session():
    """Load the local BEN3 model once and reuse it for each image."""
    return new_session("ben3")


@app.post("/api/upload")
async def upload_image(file: UploadFile = File(...)):
    """Accept a real image for validation; do not save or process it."""
    image_bytes, image_format = await read_validated_image(file)
    return {
        "status": "accepted",
        "filename": file.filename,
        "format": image_format,
        "size_bytes": len(image_bytes),
    }


@app.post("/api/remove-background", response_class=Response)
async def remove_background(
    file: UploadFile = File(...),
):
    """Remove the background locally with BEN3 and return a transparent PNG."""
    image_bytes, _image_format = await read_validated_image(file)

    try:
        result_bytes = remove(
            image_bytes,
            session=get_removal_session(),
            force_return_bytes=True,
        )
    except Exception as error:
        logger.exception("Local background removal failed")
        raise HTTPException(
            status_code=500,
            detail="Background removal failed. Check the server terminal for details.",
        ) from error

    return Response(
        content=result_bytes,
        media_type="image/png",
        headers={"Content-Disposition": 'attachment; filename="background-removed.png"'},
    )
