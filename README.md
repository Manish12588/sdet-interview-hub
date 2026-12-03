# SDET Interview Hub

300 SDET interview questions (Playwright, CI/CD, AI in QA) with simple answers, real-life analogies and examples, plus a **Test your knowledge** multiple-choice quiz per track (150 questions, 10 random per attempt).

Static site: plain HTML, CSS and JavaScript. No build step, no dependencies.

Live site: https://interview-prep.mkumardevops.in

## Project layout
    index.html            page shell
    css/style.css         theme
    js/app.js             sidebar, question lists, search, quiz
    data/00-core.js       helpers Q() and M()
    data/pw-*.js          Playwright questions (100)
    data/cicd-*.js        CI/CD questions (100)
    data/ai-*.js          AI in QA questions (100)
    data/mcq-*.js         multiple-choice quiz bank (50 per track)
    CNAME                 custom domain for GitHub Pages
    .github/workflows/pages.yml   deploys to GitHub Pages on push to main

## Run locally
    python3 -m http.server 8000     # open http://localhost:8000

## Deploy to GitHub Pages with a custom domain
1. Push this folder to a GitHub repo, branch `main`.
2. Repo > Settings > Pages > Build and deployment > Source: **GitHub Actions**.
3. In the same Pages screen set **Custom domain** to `interview-prep.mkumardevops.in` and save.
4. At your DNS provider for `mkumardevops.in` add:

       Type: CNAME   Name: interview-prep   Value: manish12588.github.io

   (Use your own GitHub username in lowercase. If the DNS is on Cloudflare, set the record to "DNS only" until HTTPS is issued.)
5. Wait for DNS (minutes to a few hours), then tick **Enforce HTTPS** in Settings > Pages.
6. Every push to `main` now redeploys automatically (see the Actions tab).

To use a different subdomain, change the name in `CNAME`, in the Pages setting and in the DNS record, and update the "Live site" line above.

## Edit content
Study questions (`data/pw-*.js`, `cicd-*.js`, `ai-*.js`):

    Q(number, "question", "simple answer", "real-life analogy", ["example text", "@code example"])

Examples starting with `@` render as code blocks.

Quiz questions (`data/mcq-*.js`):

    M("pw", sectionIndex, "question", "correct answer", ["wrong 1", "wrong 2", "wrong 3"], "why")

Answer order is shuffled in the browser. Learned/seen progress is stored in the visitor's browser (localStorage), so it is per device.

## Credits
Question list based on "300 Interview Questions" by sqatools.in (Deepesh Yadav). Answers, analogies, examples and quiz questions are original study notes.
