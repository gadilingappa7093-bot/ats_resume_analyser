# AI Resume ATS Analyzer

## 1. Project Overview
A full-stack web application that authenticates users with JWT, parses uploaded PDF resumes using `pdfjs-dist`, computes a keyword-based ATS match score against a target job description, and generates tailored improvement feedback using the Gemini API.

## 2. Objectives
- Authenticate users securely and protect resume upload and analysis endpoints with JWT middleware.
- Extract readable text from uploaded PDF resumes in memory without persisting raw files to disk.
- Calculate an ATS keyword compatibility score and generate structured resume improvement suggestions via Gemini AI.

## 3. Technologies Used
- **Programming Language:** JavaScript (ES Modules)
- **Frontend:** React, Vite, React Router DOM, HTML5, CSS3
- **Backend:** Node.js, Express.js, Multer, `pdfjs-dist`, `jsonwebtoken`, `dotenv`, `cors`
- **Database:** MongoDB Atlas (Mongoose)
- **Tools:** VS Code, Git, Gemini API (`gemini-2.5-flash`), Postman / Browser DevTools

## 4. Project Structure
```text
ai-resume-ats-analyzer/
│
├── README.md
├── client/
│   └── src/
│       └── components/
│           ├── Register/
│           ├── Login/
│           └── YourResumes/
└── server/
    ├── controllers/
    ├── middleware/
    ├── models/
    ├── routes/
    ├── utils/
    └── server.js


5. Development Progress
[x] Step 1: Project initialization

[x] Step 2: Initial setup

[ ] Step 3: Core implementation

[ ] Step 4: Testing

[ ] Step 5: Final documentation

6. How to Run
Backend
Navigate to the server/ directory and install dependencies:

Bash
npm install
Create a .env file with PORT=5000, MONGO_URI, JWT_SECRET, and GEMINI_API_KEY.

Start the server:

Bash
npm start
Frontend
Navigate to the client/ directory and install dependencies:

Bash
npm install
Start the development server:

Bash
npm run dev
7. Contributors
H Ravikumar    