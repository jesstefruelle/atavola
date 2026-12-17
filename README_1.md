# A tavola! speaker application: deploy guide

Files: `index.html` (the page), `_worker.js` (receives the form and writes it to Notion), this README.

## 1. Notion (5 min)
1. notion.so/profile/integrations > New integration > name it "A tavola form" > copy the Internal Integration Secret.
2. Open the "Speaker application form (responses)" database > ... > Connections > add "A tavola form".
3. Database ID: `e1f355d878cc4eb39e65b5f2c4e7c172`.

## 2. GitHub (3 min)
Create a free repo, upload these three files at the top level (not in a folder).

## 3. Cloudflare Pages (5 min)
1. dash.cloudflare.com > Workers & Pages > Create > Pages > Connect to Git > pick the repo.
2. Framework: None. Build command: empty. Output directory: `/`.
3. After the first deploy: Settings > Variables and Secrets > add
   - `NOTION_TOKEN` (type Secret) = the integration secret
   - `NOTION_DATABASE_ID` = `e1f355d878cc4eb39e65b5f2c4e7c172`
4. Redeploy (Deployments > Retry), then open the page.
5. Optional: Custom domains > add e.g. atavola.timetobeitalian.com.

## 4. Test
Send a fake application. It should appear in Notion with status "Received". Delete it afterwards.

## Before you share the link
- Replace `[link to privacy notice]` in index.html with the real link.
- Add the Speaker Agreement link and set it to view-only.
- Barbara confirms the derived dates (pass sales close Sun 11 Apr, deposit deadline Sun 18 Apr).

## Dates in this version
Summit Mon 22 to Fri 26 Mar 2027. Applications close Fri 22 Jan, answers Fri 5 Feb, talks Fri 19 Feb, bonus gift Fri 5 Mar, promotion 1 to 28 Mar, free access closes Sun 28 Mar, commission paid Fri 30 Apr.
