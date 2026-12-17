# CloudOps – Cloud Operations Management & Incident Tracking System

CloudOps is a MERN-stack web application for managing and tracking operational incidents in one place. It helps technical teams record incidents, assign responsibility, track status and priority, add resolution notes, and review incident history.

**GitHub Repository:** https://github.com/fazul647/CloudOps

## 1. Features

- Dashboard statistics for total, open, critical, and resolved incidents.
- Create and view incidents.
- Set incident priority: Low, Medium, High, or Critical.
- Categorize incidents into Infrastructure, Network, Application, Database, Security, and Other.
- Assign incidents to responsible engineers.
- Track incident status: Open, In Progress, and Resolved.
- Add resolution notes.
- View incident history.
- Search and filter incidents.
- View recent incidents and engineer assignment information.

## 2. Technologies Used

### Frontend
- React.js
- Vite
- React Router DOM
- Axios
- Lucide React

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- CORS
- dotenv

### Development Tools
- Visual Studio Code
- Git and GitHub
- Code0 VS Code Extension
- Claude AI

## 3. Application Architecture

CloudOps follows a client-server architecture.

1. The React frontend provides the user interface.
2. Axios sends HTTP requests to the Express REST API.
3. Express routes incoming requests to controller functions.
4. Mongoose manages communication with MongoDB.
5. MongoDB stores incident information and history.
6. The backend returns responses to the frontend.

### Project Structure

```text
CloudOps/
│
├── client/
│   └── src/
│       ├── components/
│       │   ├── CreateIncident.jsx
│       │   ├── EditIncident.jsx
│       │   ├── Navbar.jsx
│       │   ├── Sidebar.jsx
│       │   └── StatCard.jsx
│       │
│       ├── pages/
│       │   ├── Dashboard.jsx
│       │   └── Incidents.jsx
│       │
│       ├── services/
│       │   └── api.js
│       │
│       ├── App.jsx
│       ├── App.css
│       ├── index.css
│       └── main.jsx
│
├── server/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── incidentController.js
│   ├── middleware/
│   │   └── errorMiddleware.js
│   ├── models/
│   │   └── Incident.js
│   ├── routes/
│   │   └── incidentRoutes.js
│   ├── server.js
│   └── package.json
│
├── .gitignore
└── README.md
```

## 4. Requirements

Before installing the project, ensure you have:

- Node.js and npm installed.
- MongoDB Atlas account or a local MongoDB instance.
- Git installed.

## 5. Installation and Setup

### Step 1: Clone the Repository

```bash
git clone https://github.com/fazul647/CloudOps.git
cd CloudOps
```

### Step 2: Install Backend Dependencies

```bash
cd server
npm install
```

### Step 3: Configure Environment Variables

Create a `.env` file inside the `server` directory.

Add the following:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Replace the MongoDB value with your own connection string.

**Note:** Never upload your `.env` file or database credentials to GitHub.

### Step 4: Install Frontend Dependencies

Open another terminal and run:

```bash
cd CloudOps/client
npm install
npm install axios
```

## 6. Running the Application

Run the backend and frontend in two separate terminals.

### Backend

```bash
cd CloudOps/server
npm run dev
```

The backend runs at:

`http://localhost:5000`

### Frontend

```bash
cd CloudOps/client
npm run dev
```

Open the local URL displayed in the terminal, usually:

`http://localhost:5173`

## 7. API Endpoints

The API base URL is:

`http://localhost:5000/api`

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/incidents` | Retrieve all incidents |
| POST | `/incidents` | Create a new incident |
| GET | `/incidents/stats` | Retrieve dashboard statistics |
| GET | `/incidents/:id` | Retrieve a specific incident |
| PATCH | `/incidents/:id` | Update an incident |
| GET | `/incidents/:id/history` | Retrieve incident history |

## 8. Screenshots and Demonstration

Application screenshots will be added here.

### Dashboard

![CloudOps Dashboard](screenshots/dashboard.png)

### Incidents Management

![CloudOps Incidents](screenshots/incidents.png)

**Demonstration Video:** Add your public demonstration video link here after uploading it.

## 9. AI Development Experience – Code0

The Code0 VS Code extension was connected to the CloudOps GitHub repository and used to create an approved plan for frontend user-interface improvements.

The recorded Code0 plan covered the following activities:

1. Planning improvements to dashboard statistic-card styling.
2. Planning an Engineers section using existing incident assignment data.
3. Planning improvements to the Recent Incidents table.
4. Planning improvements to the incident management table.
5. Planning CSS improvements for the Engineers section and other components.

During development, I reviewed the proposed changes and learned the importance of checking AI-generated code before accepting it.

An unintended CSS change affected the original application layout. I used Git to restore the original stylesheet and recover the working design.

Claude AI was also used later for frontend improvements. I reviewed the changes and focused on preserving the existing application functionality.

## 10. Testing

The following application functions should be verified before submission:

- Dashboard statistics.
- Incident creation and retrieval.
- Incident editing.
- Engineer assignment.
- Priority and status updates.
- Resolution notes.
- Incident history.
- Search and filtering.

## 11. Security

- Environment variables are stored in `.env`.
- Database credentials should never be committed to GitHub.
- The `.gitignore` file excludes sensitive environment files and unnecessary dependencies.

## Author

**CloudOps – Cloud Operations Management & Incident Tracking System**

**GitHub Repository:** https://github.com/fazul647/CloudOps