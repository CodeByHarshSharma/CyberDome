# CyberDome
 
Two AI models walk into an arena, both answer your coding question, and a third model judges who did it better. No refs were bribed.
 
**Live demo:** https://cyber-dome.vercel.app/    
**Repo:** https://github.com/CodeByHarshSharma/CyberDome
 
<!-- Add a screenshot or a short GIF of a full round here. This is the single most useful thing in this README. -->

 
## What it does
 
1. You type a coding problem.
2. Two solver models (Gemini and Cohere) each write a solution in parallel.
3. A judge model (Grok cloud model) compares both and returns scores plus a recommendation.
4. If you are signed in, the round is saved to your history and shows up in the sidebar, titled with a shortened version of your prompt.
Guests can run the arena without an account. History needs a login.
 
## Features
 
- Side by side solutions with markdown rendering and syntax highlighting
- Judge scoring with a written recommendation
- Email and password auth, plus Google sign in through Passport
- Session stored in a 7 day httpOnly cookie
- Per user chat history, one arena round per history item
- Sign in state survives refresh and the Google redirect
- Single deployment: Express serves the React build
## Tech stack
 
| Layer | Tools |
| --- | --- |
| Frontend | React, Vite, React Router, Redux Toolkit, Axios, react-markdown, highlight.js, CSS |
| Backend | Node.js, Express, TypeScript (run with tsx) |
| AI orchestration | LangChain, LangGraph |
| Models | Gemini and Cohere as solvers, Grok cloud model as judge |
| Database | MongoDB with Mongoose |
| Auth | Passport (Google OAuth 2.0), JWT, bcryptjs, express-validator, cookie-parser |
| Deployment | Vercel |
 
## Architecture
 
```
Browser (React + Redux)
   |
   |  /api/auth/*   register, login, logout, me, Google OAuth
   |  /api/chat/*   list, open, delete history
   |  /invoke       run one arena round
   v
Express (TypeScript)
   |-- auth: Passport + JWT cookie
   |-- arena: LangGraph  ->  Gemini  \
   |                         Cohere  /-> Judge
   |-- history: Round model in MongoDB
   v
MongoDB Atlas
```
 
Design notes:
 
- `/invoke` and `/health` skip the database middleware, so a Mongo outage cannot take the arena down for guests.
- `POST /invoke` allows 5 requests per IP every 15 minutes using `express-rate-limit`'s in-memory store (no Redis). Guests and signed-in users on the same IP share the limit; failed requests count too. Adjust `limit` and `windowMs` in `Backend/src/middleware/rateLimit.middleware.ts`.
- Google accounts link to an existing email account only when Google reports the email as verified.
 
 
## Getting started
 
### Prerequisites
 
- Node.js 20 or newer
- A MongoDB connection string (Atlas free tier works)
- API keys for Gemini and Cohere
- An Ollama cloud API key (or a local Ollama setup)
- A Google OAuth client from the Google Cloud console
### Install
 
```bash
git clone https://github.com/CodeByHarshSharma/CyberDome.git
cd CyberDome
 
cd Backend && npm install
cd ../Frontend && npm install
```
 
### Environment variables
 
Create `Backend/.env`:
 
```env
PORT=3000
NODE_ENV=development
 
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=a_long_random_string
 
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
GOOGLE_CALLBACK_URL=http://localhost:5173/api/auth/google/callback
 
GOOGLE_API_KEY=your_gemini_key
COHERE_API_KEY=your_cohere_key
GROK_API_KEY=your_grok_key
```
 
Rename the model keys if your `config.ts` uses different names.
 
### Google OAuth setup
 
In the Google Cloud console, add these authorized redirect URIs:
 
- `http://localhost:5173/api/auth/google/callback` for development
- `https://your-production-domain/api/auth/google/callback` for production
In dev the browser only talks to Vite, which proxies `/api` and `/invoke` to Express. That keeps the cookie on the same origin as the React app.
 
### Run locally
 
```bash
# terminal 1
cd Backend
npm run dev
 
# terminal 2
cd Frontend
npm run dev
```
 
Open http://localhost:5173.
 
## Deployment (Vercel)
 
1. Set the Vercel project Root Directory to `Backend`.
2. Build the frontend into `Backend/public`. Vite is configured with `outDir: '../Backend/public'`.
3. Add every variable from `.env` in Project Settings, with `NODE_ENV=production`.
4. Set `GOOGLE_CALLBACK_URL` to the stable production domain, not a per deployment URL.
5. Add the same callback URL in the Google console.
`vercel.json` keeps `public/**` in the function bundle so Express can serve `index.html` when someone refreshes `/login`.

 

## Author
 
Harsh Sharma
GitHub: [CodeByHarshSharma](https://github.com/CodeByHarshSharma)
 
