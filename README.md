# Innovation Leadership · Kuching 2027 — cohort site

A simple static site for the programme cohort. No build step.

## Update the content
Edit **content.js** only. Dates, sessions, faculty, venue notes, resources, FAQs and contacts all live there.
To publish a resource, paste its link into the `url` field (for example a Google Drive or OneDrive share link).

## Deploy to Vercel (about 5 minutes)

**Option A: through GitHub (no coding)**
1. Sign in at vercel.com with your GitHub account.
2. On GitHub, create a new repository and upload these files to it (Add file → Upload files).
3. In Vercel, click **Add New → Project**, pick the repository, leave all settings as they are, and click **Deploy**.
4. Your site is live at `your-project.vercel.app`. Every time you change a file on GitHub, Vercel republishes it automatically.

**Option B: command line**
```
npm i -g vercel
cd kuching-site
vercel        # first deploy (preview)
vercel --prod # publish
```

## Notes
- The site tells search engines not to index it (`vercel.json`), so only people with the link will find it.
- Do not put personal participant data (IC numbers, phone lists) on this site.
- To add password protection, use Vercel's Deployment Protection (paid plans) or keep the link private.
