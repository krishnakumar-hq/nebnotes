"""Cloud-first GitHub draft storage, D1 media/admin clients, website sync, and static publishing for NEB Notes Studio."""
from .admin_export import build_admin_import_instructions, build_admin_panel_payload, build_ordered_blocks_from_markdown
from .block_model import (
    BLOCK_LABELS,
    BLOCK_TYPES,
    block_summary,
    block_to_markdown,
    blocks_to_managed_payload,
    blocks_to_markdown,
    duplicate_block,
    markdown_to_blocks,
    move_block,
    new_block,
    reorder_block,
)
from .d1_admin_client import AdminApiError, D1AdminClient
from .diagnostics import DiagnosticCheck, DiagnosticsReport, auto_repair_issues, run_full_diagnostics
from .github_auth import GitHubAuthSession, check_github_connection, get_github_token_secure
from .github_drafts import CloudDraftError, ConcurrentEditError, GitHubDraftStore
from .importers import (
    ImportReport,
    compress_image_preserving_gif,
    file_sha256,
    import_docx,
    import_pdf,
    import_pptx,
    rotate_image_file,
)
from .manifest_client import ManifestRefreshResult, check_live_website, load_local_manifest, refresh_website_structure
from .mcq_importer import ParsedMcq, parse_mcq_text
from .media_client import D1MediaClient, MediaApiError, MediaValidationError, compute_file_sha256, validate_upload_candidate
from .record_adapters import SourceRecordAdapter, decode_d1_bachelor_row, decode_d1_calendar_row, decode_d1_site_content_row
from .site_sync import SourceStatus, WebsiteSyncClient, WebsiteSyncSnapshot, scan_static_json_records
from .static_publisher import (
    apply_static_record_patch,
    build_school_mcq_record,
    find_static_source_module,
    inspect_static_module_writability,
    publish_static_record_pr,
)
from .studio_updater import StudioUpdateCheck, backup_studio_and_drafts, check_for_studio_updates, read_installed_version

__all__ = [
    "AdminApiError",
    "CloudDraftError",
    "ConcurrentEditError",
    "D1AdminClient",
    "D1MediaClient",
    "GitHubAuthSession",
    "GitHubDraftStore",
    "MediaApiError",
    "MediaValidationError",
    "SourceRecordAdapter",
    "SourceStatus",
    "WebsiteSyncClient",
    "WebsiteSyncSnapshot",
    "apply_static_record_patch",
    "build_admin_import_instructions",
    "build_admin_panel_payload",
    "build_ordered_blocks_from_markdown",
    "build_school_mcq_record",
    "check_github_connection",
    "compute_file_sha256",
    "decode_d1_bachelor_row",
    "decode_d1_calendar_row",
    "decode_d1_site_content_row",
    "find_static_source_module",
    "get_github_token_secure",
    "inspect_static_module_writability",
    "publish_static_record_pr",
    "scan_static_json_records",
    "validate_upload_candidate",
]
