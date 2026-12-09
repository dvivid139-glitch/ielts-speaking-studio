# D-VIVID Consultant — IELTS Speaking Studio

Mobile-first, dark red & white IELTS Speaking Part 2 & Part 3 web application featuring 20 Cue Cards, 80 prompt bullet points, 140 follow-up questions, timed preparation/speaking simulator, and voice recording.

## Deploy to Vercel

### Option 1: Vercel CLI
```bash
npm i -g vercel
vercel --prod
```
When prompted for the project settings, keep the root directory as `.` and leave the build command empty (zero-build static site).

### Option 2: Vercel Dashboard (Git or Drag & Drop)
1. Push this folder to GitHub/GitLab/Bitbucket (or import the project folder in Vercel).
2. Framework Preset: **Other** (Static HTML/CSS/JS).
3. Output Directory: `.` (default).
4. Deploy — HTTPS is enabled automatically, enabling browser microphone self-recording on desktop and mobile.
