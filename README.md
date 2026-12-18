# JobTrack – Job Application Management System

JobTrack is a MERN stack web application that helps users manage and track their job applications in one place.

## Features

- Add new job applications.
- View all saved applications.
- Edit application details and status.
- Delete applications.
- Search applications by company name or job role.
- Filter applications by status.
- View dashboard statistics.
- Store application data in MongoDB.

## Technologies Used

**Frontend**
- React.js
- Vite
- CSS

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose

## Project Structure

```text
JobTrack/
├── client/
│   ├── public/
│   └── src/
│       ├── App.jsx
│       ├── App.css
│       ├── index.css
│       └── main.jsx
├── server/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/shaikafreen04/JobTrack-MERN.git
cd JobTrack-MERN
```

### 2. Setup Backend

```bash
cd server
npm install
```

Create a `.env` file inside the server folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Start the backend:

```bash
npm run dev
```

### 3. Setup Frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Open the local URL displayed by Vite in your browser.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/jobs | Get all applications |
| POST | /api/jobs | Add an application |
| PUT | /api/jobs/:id | Update an application |
| DELETE | /api/jobs/:id | Delete an application |

## AI Tool Usage

CodeZero AI was used as an AI-assisted development tool during the development of JobTrack.

### Activities Performed

1. **Project Structure Analysis:** Reviewed the frontend, backend, database structure, and application workflow.
2. **Backend Code Review:** Analysed API routes, controllers, database connection, and validation logic.
3. **Frontend Code Review:** Reviewed React components, API integration, error handling, and user interface improvements.
4. **Security Review:** Identified potential security issues, including unrestricted CORS, missing input validation, and invalid ID handling.
5. **Code Improvements:** Used selected AI suggestions to improve backend validation, database connection handling, CORS configuration, and error responses.

### Verification

The implemented changes were independently tested using API requests through PowerShell. Tests included invalid job IDs, invalid URLs, empty URL values, and nonexistent job records.

AI suggestions were reviewed before implementation, and selected changes were applied and tested.

## Limitations

- User authentication and authorization are not implemented.
- The current API does not provide user-specific application ownership.
- Additional security improvements are required before production deployment.
## Future Improvements

- User authentication
- Application reminders
- Data visualization
- Export application records

## Author

Developed as a MERN stack project.
## Application Screenshots

### Dashboard
![JobTrack Dashboard](client/screenshots/dashboard.png)

### My Applications
![My Applications](client/screenshots/applications.png)

### Settings
![Settings](client/screenshots/settings.png)
