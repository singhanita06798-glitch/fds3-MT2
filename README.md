# Campus Lost and Found Portal

A full-stack web application for students to report lost/found campus items, browse reports, search and filter records, view details, and update an item's status.

## Technology
- Frontend: React 18, Vite, React Router, Fetch API
- Backend: Node.js, Express.js
- Database: MongoDB with Mongoose

## Features
- Dashboard statistics: total, lost, found, open, and returned reports
- Create Lost and Found reports
- Browse, search by item name, and filter by type/category
- View complete item details
- Update status: Open, Claimed, Returned
- Delete item reports
- Mongoose validation and automatic `createdAt` / `updatedAt` timestamps

## Folder structure
```text
fsd3-mt2/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── services/
│   ├── .env.example
│   └── package.json
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── .env.example
│   ├── .gitignore
│   └── package.json
└── README.md
```

## Requirements
Install Node.js (LTS) and MongoDB Community Server, or create a MongoDB Atlas cluster.

## Step 1: Start MongoDB
For a local MongoDB installation, start the MongoDB service. The default connection used below is:
`mongodb://127.0.0.1:27017/CampusLostFoundDB`

MongoDB creates the database and `items` collection automatically when the first report is saved.

## Step 2: Configure and run backend
Open a terminal in the project root:

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

If you use MongoDB Atlas, replace `MONGODB_URI` in `backend/.env` with your Atlas connection string. Keep `.env` private.

Backend runs at `http://localhost:5000`.

## Step 3: Configure and run frontend
Open a second terminal in the project root:

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

Open the Vite URL printed in the terminal (normally `http://localhost:5173`).

## API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/items` | Create item report |
| GET | `/api/items` | Get all reports; supports `search`, `reportType`, `category`, `status` query filters |
| GET | `/api/items/:id` | Get one report |
| PUT | `/api/items/:id` | Update item fields/status |
| DELETE | `/api/items/:id` | Delete report |
| GET | `/api/dashboard` | Dashboard statistics |

Example create request:
```json
{
  "itemName": "Black wallet",
  "description": "Small black wallet with student card inside",
  "reportType": "Lost",
  "category": "Accessories",
  "location": "Central Library",
  "reportDate": "2026-12-29",
  "studentName": "Student Name",
  "rollNumber": "YOUR_ROLL_NUMBER",
  "contactEmail": "student@example.com"
}
```
The API sets the initial status to `Open`.

## Step-by-step application flow
1. Open Dashboard. The frontend requests `/api/dashboard` and `/api/items`.
2. Choose **Report Item** and complete the form.
3. The form calls `POST /api/items`. Express validates the request through the Mongoose schema and saves it in MongoDB.
4. Open **Browse Items**. The frontend calls `GET /api/items`.
5. Search or filter. The selected filters are sent as query parameters to the same GET endpoint.
6. Select **View details**. The app calls `GET /api/items/:id`.
7. Change the status. The app sends `PUT /api/items/:id` with the new status.
8. Delete a report from Browse Items. The app sends `DELETE /api/items/:id`.

## GitHub submission
The required repository name is `fsd3-mt2`.

```bash
git init
git add .
git commit -m "Build Campus Lost and Found Portal"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/fsd3-mt2.git
git push -u origin main
```

Before pushing:
- Replace `YOUR NAME` and `YOUR ROLL NUMBER` in `frontend/src/App.jsx`.
- Do not upload `.env`, `node_modules`, database credentials, or secrets.
- Confirm both `frontend/` and `backend/` folders are visible in GitHub.

## Common errors
- **MongoDB connection refused:** ensure the local MongoDB service is running, or verify the Atlas URI.
- **Frontend cannot reach backend:** confirm backend is running on port 5000 and `VITE_API_URL` is `http://localhost:5000/api`.
- **Port already in use:** stop the other process or change `PORT` in backend `.env`.
