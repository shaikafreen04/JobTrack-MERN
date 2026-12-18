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

AI-assisted development activities will be documented here, including prompts used, suggestions reviewed, changes accepted or rejected, and independent verification.

## Future Improvements

- User authentication
- Application reminders
- Data visualization
- Export application records

## Author

Developed as a MERN stack project.
