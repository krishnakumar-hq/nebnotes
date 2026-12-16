# Admin Managed Media Storage Setup (Cloudflare D1 Free-Tier Binary BLOBs)

NEB Notes Nepal stores managed school and CSIT media files as binary BLOB chunks in dedicated **Cloudflare D1** databases (`MEDIA_DB`), keeping the entire platform on Cloudflare's zero-cost free tier without R2 or paid object storage.

## 1. D1 Databases

- **Production:** `nebnotes-media-prod` (`ddb07535-9578-463d-ace8-b4717533a698`)
- **Preview:** `nebnotes-media-preview` (`91ca5ed7-96e1-4889-9c47-79e1bc727d43`)

Both are configured in `web/wrangler.toml` under `MEDIA_DB` (top-level for Production, `[env.preview]` for Preview). `ANALYTICS_DB` (`nebnotes-analytics`) remains completely separate.

## 2. Apply Media Migrations

```powershell
cd web
npx wrangler d1 execute nebnotes-media-prod --remote --file=../media-migrations/0001_d1_media_storage.sql
npx wrangler d1 execute nebnotes-media-preview --remote --file=../media-migrations/0001_d1_media_storage.sql
```

## 3. Limits & Security

- **Database Quota Cap:** 400 MiB per media database (reserving headroom within D1's 500 MiB free-tier per-database limit).
- **Max File Size:** 20 MiB per file (`MAX_MANAGED_MEDIA_BYTES`).
- **Chunk Size:** 1,500,000 bytes (`D1_MEDIA_CHUNK_BYTES`), stored as raw binary `BLOB` rows in `media_chunks` (below D1's 2,000,000-byte row limit).
- **Access Control:** Draft/unattached uploads remain private; `/api/media/[...key]` serves files only when attached to published `managed_site_content`; `/api/bachelors/media/[...key]` keeps CSIT Unit 1 public and gates Unit 2+ behind verified student authentication.
