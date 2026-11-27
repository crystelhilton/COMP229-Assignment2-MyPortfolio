# COMP229 Assignment 3 - MyPortfolio

Crystel Hilton

This is my full stack portfolio app. The React frontend is connected to the Node.js and Express backend with a MongoDB Atlas database (Portfolio). The frontend uses the backend APIs for sign up, sign in, the contact form, projects and qualifications.

## How to run

1. Run `npm install` in the main folder and in the client folder
2. Add a `.env` file in the main folder with MONGODB_URI and JWT_SECRET
3. `cd client` then `npm run dev`

Frontend runs on http://localhost:5173 and the backend runs on http://localhost:3000

## User roles

- **Admin** can create, read, update and delete projects, qualifications and contact messages. The Admin role is set in MongoDB.
- **User** signs up on the site and can only view.

## APIs

- /api/contacts
- /api/projects
- /api/qualifications
- /api/users
- /auth/signin and /auth/signout

Reading projects and qualifications is public. Sending a message from the Contact form is public. Create, update and delete need a token and the Admin role.
