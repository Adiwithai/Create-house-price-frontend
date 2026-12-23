# House Price Prediction — Frontend

Modern, responsive React frontend for the AI House Price Prediction
project. It talks to the existing FastAPI backend — no mock data, no fake
predictions. Every price shown comes from the trained Machine Learning model.

## Tech stack

- React 19 + Vite 8 (JavaScript)
- Tailwind CSS 3
- Lucide React icons

## Project structure

```
frontend/
├── index.html
├── package.json / package-lock.json
├── vite.config.js / tailwind.config.js / postcss.config.js
├── .env.example
├── public/favicon.svg
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── pages/Home.jsx            # page composition + prediction state
    ├── components/
    │   ├── Navbar.jsx            # nav + live API status indicator
    │   ├── Hero.jsx              # headline, illustration, highlights
    │   ├── PredictionForm.jsx    # 7-field validated form
    │   ├── ResultCard.jsx        # price result + submitted info
    │   ├── About.jsx
    │   └── Footer.jsx            # includes Contact section
    └── services/api.js           # backend calls + error handling
```

## Prerequisites

- Node.js 18+ (tested with Node 24) and npm
- The FastAPI backend running (see the backend project's README)

## Run locally

**1. Start the backend** (in the backend folder):

```bash
uvicorn app.main:app --reload --port 8000
# API: http://127.0.0.1:8000   Docs: http://127.0.0.1:8000/docs
```

**2. Start the frontend:**

```bash
cd frontend
npm install
cp .env.example .env     # Windows: copy .env.example .env
npm run dev
```

Open **http://localhost:5173** (Vite also prints the exact URL).

The navbar shows a live **API connected / API offline** indicator from
`GET /health`, so you can see immediately whether the backend is reachable.

## Run in VS Code

1. Open the `frontend` folder in VS Code (**File → Open Folder**).
2. Open the integrated terminal (**Terminal → New Terminal**, or `` Ctrl+` ``).
3. Run `npm install`, then `npm run dev`.
4. Ctrl+click the printed `http://localhost:5173` link to open the site.
5. Keep the backend running in a second terminal (see below) — the navbar
   indicator turns green ("API connected") when it can reach the backend.

## Connect to the existing backend

The frontend calls the FastAPI backend directly; there is no mock data.

1. Start the backend from the backend project folder:
   `uvicorn app.main:app --reload --port 8000`
2. Verify it: open http://127.0.0.1:8000/health (should show
   `"model_loaded": true`) and http://127.0.0.1:8000/docs (Swagger UI).
3. The frontend reads the API address from `.env`
   (`VITE_API_BASE_URL=http://127.0.0.1:8000`).
4. The backend CORS configuration already allows both
   `http://localhost:5173` and `http://127.0.0.1:5173`, so no backend
   change is needed for local development.

## Configuration

`.env`:

```bash
VITE_API_BASE_URL=http://127.0.0.1:8000
```

For production, set this to the deployed backend URL, e.g.
`https://house-price-api.onrender.com`, and make sure that frontend origin
is in the backend's `CORS_ORIGINS`.

## Prediction flow

The form sends exactly the 7-feature contract:

```json
POST /predict
{
  "OverallQual": 7, "GrLivArea": 2000, "GarageCars": 2,
  "TotalBsmtSF": 1000, "FullBath": 2, "TotRmsAbvGrd": 7, "YearBuilt": 2005
}
→ { "success": true, "predicted_price": 229789.97, "currency": "USD" }
```

Handled states: client-side validation, loading spinner, backend
validation errors (per-field), network/backend-unavailable errors, and a
result card with the price, submitted house information, and
"Predict Another House".

## Production build

```bash
npm run build     # outputs dist/
npm run preview   # preview the production build locally
```

Deploy `dist/` to Vercel/Netlify/any static host. Set
`VITE_API_BASE_URL` in the host's environment variables before building.

## Verified (2026-12-23)

- `npm install` ✓, `npm run build` ✓ (no errors)
- Frontend dev server at http://127.0.0.1:5173 ✓
- Real backend integration: `GET /health` OK, CORS preflight from
  `http://localhost:5173` OK, example payload returned
  `predicted_price: 229789.97` from the trained model ✓
- Invalid payload returns HTTP 422 with per-field errors, displayed in the form ✓
