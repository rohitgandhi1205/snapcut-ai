"""Small SQLite setup for SnapCut's future shared image library."""

import sqlite3
from pathlib import Path

PROJECT_DIR = Path(__file__).resolve().parent
DATA_DIR = PROJECT_DIR / "data"
DATABASE_PATH = DATA_DIR / "snapcut.db"


def initialize_database() -> None:
    """Create the local database, table, and one starter Sample row."""
    DATA_DIR.mkdir(exist_ok=True)

    with sqlite3.connect(DATABASE_PATH) as connection:
        connection.execute(
            """
            CREATE TABLE IF NOT EXISTS image_records (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                original_filename TEXT NOT NULL,
                original_path TEXT NOT NULL,
                processed_path TEXT,
                record_type TEXT NOT NULL
                    CHECK (record_type IN ('Sample', 'User')),
                created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
            )
            """
        )

        sample_image = PROJECT_DIR / "photo-small.png"
        if sample_image.is_file():
            connection.execute(
                """
                INSERT INTO image_records (
                    original_filename, original_path, processed_path, record_type
                )
                SELECT ?, ?, NULL, 'Sample'
                WHERE NOT EXISTS (
                    SELECT 1 FROM image_records
                    WHERE original_filename = ? AND record_type = 'Sample'
                )
                """,
                (sample_image.name, sample_image.name, sample_image.name),
            )
