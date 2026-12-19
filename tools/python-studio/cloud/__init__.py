"""Cloud-first GitHub draft storage, D1 media/admin clients, website sync, and static publishing for NEB Notes Studio."""
from .admin_export import build_admin_import_instructions, build_admin_panel_payload, build_ordered_blocks_from_markdown
from .d1_admin_client import AdminApiError, D1AdminClient
from .github_auth import GitHubAuthSession, check_github_connection, get_github_token_secure
from .github_drafts import CloudDraftError, ConcurrentEditError, GitHubDraftStore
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
