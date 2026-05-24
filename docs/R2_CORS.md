# Cloudflare R2 CORS untuk Upload Browser

Agar upload langsung dari browser ke presigned URL R2 berjalan, bucket R2 perlu CORS policy.

Contoh CORS untuk development dan production:

```json
[
  {
    "AllowedOrigins": [
      "http://localhost:3000",
      "https://domain-kamu.com"
    ],
    "AllowedMethods": ["GET", "PUT", "HEAD"],
    "AllowedHeaders": ["*"],
    "ExposeHeaders": ["ETag"],
    "MaxAgeSeconds": 3600
  }
]
```

Ganti `https://domain-kamu.com` dengan domain LengkaraCode nanti.

Catatan:
- Upload file memakai `PUT` ke presigned URL.
- Download file memakai presigned URL `GET`.
- Jangan jadikan bucket public untuk file client.
- Simpan metadata file di Supabase table `project_files`.
