# IssueOps

## Requirements

- Node.js 20.19 or later and npm
- MongoDB running locally, or a MongoDB connection URI

## Setup

Install dependencies:

```powershell
npm install --prefix server
npm install --prefix client
```

Create `server\.env` from `server\.env.example` and set `MONGO_URI` to your MongoDB connection URI. The example uses a local MongoDB database at `mongodb://127.0.0.1:27017/issueops`.

For MongoDB Atlas, copy the application connection string from your Atlas cluster's Connect dialog and set `MONGO_URI` in `server\.env` to that string. Use `issueops` as the database name in the URI. Keep the actual URI in the local `.env` file and out of source control. Restart the API after changing it.

## Run

In one terminal, start the API:

```powershell
npm run dev --prefix server
```

In another terminal, start the client:

```powershell
npm run dev --prefix client
```

Open the Vite URL printed in the client terminal. The Vite development server proxies `/api` requests to the API at `http://localhost:5000`.

Check the API health endpoint:

```powershell
Invoke-RestMethod http://localhost:5000/api/health
```

The server connects to MongoDB before it starts listening. If MongoDB is unavailable or `MONGO_URI` is missing, startup reports the error and exits.
