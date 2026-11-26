## Personal Portfolio — Aaditya Kshetri

Live at **https://aadityakshetri.com.np** (hosted free on Netlify).

### Run locally
```bash
git clone https://github.com/bisw4sh/Aaditya-Kshetri.git
cd Aaditya-Kshetri
python3 -m http.server 8000   # then open http://localhost:8000
```

### LinkedIn feed (Portfolio page)
Edit `pages/linkedin-config.js`:
- **Auto-sync:** create a free "LinkedIn Profile Posts" widget on SociableKIT or Elfsight and paste its ID into `widget`.
- **Hand-picked:** on LinkedIn open a post → `...` → *Embed this post*, and paste the code or post URL into `posts`.

### Deploy on Netlify (free)
1. Sign in at https://app.netlify.com with GitHub → **Add new site → Import an existing project** → pick this repo.
2. Build command: *(leave empty)* · Publish directory: `.` (already set in `netlify.toml`). Deploy.
3. **Site configuration → Domain management → Add a domain** → `aadityakshetri.com.np` (also add `www`).
4. At your DNS provider set:
   | Type  | Name | Value |
   |-------|------|-------|
   | A     | @    | `75.2.60.5` |
   | CNAME | www  | `<your-site-name>.netlify.app` |
   Remove any old A/CNAME records that pointed to the previous host.
5. Once DNS resolves, Netlify issues a free HTTPS certificate automatically (Domain management → HTTPS).

Every push to `main` redeploys automatically.
