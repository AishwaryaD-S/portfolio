# Aishwarya Dhakephalkar – Portfolio

Static site: HTML + CSS + JavaScript. No install needed.

## Run locally (PowerShell)
    cd path\to\portfolio
    python -m http.server 8000
Open http://localhost:8000 (or just double-click index.html).

## Add project screenshots
Save your real screenshots in `assets\` as:
`gridsight-dashboard.png`, `supplychain-dashboard.png`, `ecosort-dashboard.png`
(until then, each card shows a link to the live app instead).

## GitHub
    git init
    git add .
    git commit -m "Add portfolio"
    git branch -M main
    git remote add origin https://github.com/AishwaryaD-S/portfolio.git
    git push -u origin main
(Create an empty repo named `portfolio` on github.com first.)

## Deploy on Vercel (free)
vercel.com -> Sign up with GitHub -> Add New Project -> pick `portfolio` -> Framework: Other -> Deploy.

## Update later
Edit files, then: `git add .` / `git commit -m "Update"` / `git push`. Vercel redeploys automatically.
To replace the resume, overwrite `assets\resume.pdf`.
