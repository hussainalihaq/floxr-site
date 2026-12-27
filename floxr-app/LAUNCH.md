# Before launch

## 1. Fill in the placeholders

All of them are in `lib/founder.ts`. Previews show them with a dashed outline.
The live site leaves unanswered ones out, so nothing unfinished is ever public.

| Where it shows | What is needed |
|---|---|
| Home, sample | The site shows labelled example rows until you add the real document list: document, section, paragraph and page. Then set `isReal: true` |
| Home, questions | Who checks each file, and their relevant experience |
| Home, questions | Hours you can be reached, in US Eastern time |
| Home, questions and Privacy | Who can open client files |
| Home, questions and Privacy | How long files are kept |
| Home, questions and Privacy | Whether the software that reads project books uses AI, and which company runs it |
| Home, questions | Rounds of changes included, and how quickly you return them |
| Footer and Privacy | Postal address in Lahore |
| Privacy | Registered business name, storage provider and region, start date |

## 2. Create the database table

Run `prisma/migrations/20261228000000_sample_request/migration.sql` in the Supabase SQL editor.
It adds one table and does not change existing ones. Until then, requests are saved in the older
contact table and show in `/admin` under Contact Submissions.

## 3. Create private file storage

Create an AWS S3 bucket with **Block all public access** on (or a Cloudflare R2 bucket).

CORS rule. Add the preview address while testing:

```json
[{ "AllowedOrigins": ["https://www.floxr.co"], "AllowedMethods": ["PUT"], "AllowedHeaders": ["*"], "MaxAgeSeconds": 3600 }]
```

Lifecycle rules: delete incomplete multipart uploads after 2 days, and delete `requests/` files
after the period you promise on the Privacy page.

The access key needs only these permissions on `requests/*`: `s3:PutObject`, `s3:GetObject`,
`s3:DeleteObject`, `s3:ListMultipartUploadParts`.

## 4. Add settings in Vercel, then redeploy

Add them to Preview first. Never put them in this public repository.

| Name | Value |
|---|---|
| `STORAGE_BUCKET`, `STORAGE_REGION` | Bucket name and region (`auto` for R2) |
| `STORAGE_ACCESS_KEY_ID`, `STORAGE_SECRET_ACCESS_KEY` | Storage key |
| `STORAGE_ENDPOINT` | R2 only |
| `FORM_SECRET` | A long random string |
| `SMTP_USER`, `SMTP_PASS` | hello@floxr.co and a Zoho app password |
| `SMTP_HOST` | Only if your Zoho account doesn't use `smtp.zoho.com` |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY` | Cloudflare Turnstile, both or neither |
| `DATABASE_URL`, `ADMIN_PASSWORD` | Existing settings; check that Preview has them |

Requests and PDFs appear at `/admin`.

## 5. Test on the preview

- Send a request with a large PDF from a real phone on mobile data.
- Check that both emails reach hello@floxr.co, not spam.
- Download the PDF from `/admin`.
