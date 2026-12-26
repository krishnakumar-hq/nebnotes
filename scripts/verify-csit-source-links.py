"""Exercise CSIT adoption guards against an isolated in-memory SQLite database."""
import sqlite3
from pathlib import Path

db = sqlite3.connect(":memory:")
db.execute("PRAGMA foreign_keys=ON")
for name in ("0006_managed_bachelor_content.sql", "0010_bachelor_ordered_content_blocks.sql",
             "0012_bachelor_archive_status.sql", "0015_csit_static_source_links.sql"):
    db.executescript((Path(__file__).resolve().parents[1] / "migrations" / name).read_text(encoding="utf-8-sig"))

db.execute("""INSERT INTO managed_bachelor_content
    (id,programme_id,curriculum_profile_id,semester_number,course_id,course_code,resource_type,title,content,status,
     created_by_uid,updated_by_uid,created_at,updated_at)
    VALUES ('copy','csit','profile',1,'course','CSC','notes','Title','Original','draft','test','test','now','now')""")
db.execute("INSERT INTO managed_csit_source_links VALUES ('source','copy',1,'test','now')")

def rejected(sql):
    try:
        db.execute(sql)
    except sqlite3.IntegrityError:
        return
    raise AssertionError("Expected constraint rejection")

rejected("UPDATE managed_bachelor_content SET status='published' WHERE id='copy'")
db.execute("UPDATE managed_csit_source_links SET is_visible=0 WHERE source_id='source'")
db.execute("UPDATE managed_bachelor_content SET status='published' WHERE id='copy'")
rejected("UPDATE managed_csit_source_links SET is_visible=1 WHERE source_id='source'")
db.execute("UPDATE managed_bachelor_content SET status='draft' WHERE id='copy'")
db.execute("UPDATE managed_csit_source_links SET is_visible=1 WHERE source_id='source'")
rejected("INSERT INTO managed_csit_source_links VALUES ('source','copy',1,'test','now')")
assert db.execute("SELECT content FROM managed_bachelor_content WHERE id='copy'").fetchone()[0] == "Original"
print("CSIT source link, duplicate, publication and restore guards passed (in-memory SQLite).")
