# LengkaraCode Storage Architecture

## Final storage decision

LengkaraCode uses two services:

1. **Supabase**
   - Authentication
   - PostgreSQL database
   - user profiles
   - projects
   - invoices
   - messages
   - file metadata

2. **Cloudflare R2**
   - project files
   - design files
   - ZIP/source code
   - client assets
   - videos
   - large uploads

## Why not store all files in Supabase Storage?

Supabase is excellent for auth and database. For large project files, video, ZIP, and client deliverables, R2 is better as the main storage layer because it keeps the web app more flexible and cost-controlled as the number of clients grows.

## How files work

1. User/admin requests an upload URL from Next.js.
2. Next.js checks Supabase Auth and project access.
3. Next.js creates a temporary signed upload URL for Cloudflare R2.
4. Browser uploads the file directly to R2.
5. Browser calls complete-upload API.
6. Supabase stores only the file metadata.
7. Download uses a temporary signed URL after permission check.

## Important tables

- `projects`
- `project_updates`
- `project_files`

## Important env variables

```env
R2_ACCOUNT_ID=""
R2_ACCESS_KEY_ID=""
R2_SECRET_ACCESS_KEY=""
R2_BUCKET_NAME="lengkaracode-client-files"
```
