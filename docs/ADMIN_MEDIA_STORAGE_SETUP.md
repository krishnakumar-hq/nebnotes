# School content media storage setup

The School Content publishing workspace stores media in a **private Cloudflare R2 bucket**. The bucket is not publicly exposed. The website streams an object only after D1 confirms that a currently published content record references it.

## One-time Cloudflare setup

1. In the Cloudflare account that owns the `nebnotes` Pages project, create an R2 **Standard** bucket named `nebnotes-media`. Keep public R2.dev access disabled; do not attach a public bucket domain.
2. Open **Workers & Pages → nebnotes → Settings → Bindings → Add → R2 bucket**.
3. Set **Variable name** to exactly `MEDIA_BUCKET` and select `nebnotes-media`.
4. Add the binding separately to the **Production** and **Preview** environments.
5. Redeploy the Pages project so the new binding reaches the Functions runtime.
6. Open Admin Portal → **System Health & Verification**. The new **Cloudflare R2 school media** check should report Available. Then open School Content → Media library.

Cloudflare documents this Pages binding workflow here:
https://developers.cloudflare.com/pages/functions/bindings/

## Supported media

The admin uploader accepts JPEG, PNG, WebP, GIF, MP4, WebM, MOV, MP3, M4A, OGG, WAV, WEBA, PDF, DOC/DOCX, XLS/XLSX, PPT/PPTX, TXT and CSV.

- Maximum upload: **100 MB per file**.
- Protected in-admin preview: **25 MB per file**.
- PDFs use the site's inline canvas reader.
- Images, video and audio render on the published student page.
- DOCX and PPTX files are parsed and rendered in-page. The reader preserves text, headings, tables and embedded raster images; complex Office themes, animations, SmartArt and some charts are not pixel-identical to Microsoft Office.
- Uploads remain private while unattached or attached only to drafts.
- A file cannot be deleted while any saved content record still references it.
- Unpublishing a record stops the media endpoint from serving its files after the current request/cache window.

## Cost and billing

R2 has monthly included Standard storage and request allowances, but usage above those allowances can be charged. Egress is free. Review the current terms before enabling uploads:
https://developers.cloudflare.com/r2/pricing/

No Firebase Storage billing change is needed for this implementation. No R2 bucket or billing setting is created automatically by this code change.

## Local testing without credentials

`web/wrangler.toml` declares the `MEDIA_BUCKET` R2 binding. When the Pages test server runs through Wrangler, Miniflare emulates the bucket locally; no Cloudflare login, API token, real bucket or billing configuration is needed for that isolated test environment. This does not create or touch a production bucket. The browser suite can also intercept the public-content API and media URLs to exercise the real student renderer with synthetic PDF, DOCX and PPTX bytes.

For production and Cloudflare Preview, the Pages project still needs the real private `nebnotes-media` bucket bound to `MEDIA_BUCKET`. Without that binding, the upload API returns `MEDIA_BUCKET_UNAVAILABLE`; it does not silently fall back to temporary storage or an unconfigured third-party store.
