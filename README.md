# Deploy Demo: a tiny Express API

Routes: `/`, `/health`, `/api/hello`, `/api/products`, `/api/products/:id`

## Run locally

```
npm install
npm start
```

Open http://localhost:3000/api/hello

## Put it on GitHub

```
git init
git add .
git commit -m "deploy demo"
git branch -M main
git remote add origin https://github.com/<your-username>/deploy-demo.git
git push -u origin main
```

`.gitignore` keeps `node_modules` and `.env` out of GitHub.

## Deploy on Render (Web Service)

1. Sign in at render.com with GitHub.
2. New + -> Web Service -> choose the `deploy-demo` repo.
3. Settings:
   - Runtime: Node
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Instance type: Free
4. Environment -> add `GREETING` = `Namaste`.
5. Create Web Service, wait for "Live", then open the URL it shows.
6. Test `https://<your-app>.onrender.com/api/hello`. The greeting comes from the Render setting, not from the code.

Free instances go to sleep when unused, so the first request after a break can take about a minute.

## Deploy on Vercel (serverless)

1. Sign in at vercel.com with GitHub.
2. Add New -> Project -> import the `deploy-demo` repo.
3. Leave the defaults. In Environment Variables add `GREETING`.
4. Deploy, then open `https://<your-project>.vercel.app/api/hello`.

`api/index.js` and `vercel.json` make Vercel run the same app as a serverless function.

## Render or Vercel?

| | Render | Vercel |
|---|---|---|
| Server | Always-running Node process | Runs per request (serverless) |
| Good for | Express APIs, Socket.IO | Front ends, small APIs |
| Free plan | Sleeps when unused | No sleeping, short function time limit |

## Update it

Change the code, then `git add . && git commit -m "change" && git push`. Both hosts redeploy automatically.
