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





# ATS Resume Analyzer (Gemini)

A Node.js module that compares a **resume** against a **job description** using Google's **Gemini 2.5 Flash** model and returns a structured JSON report: extracted skills, skill gaps, ATS-friendly bullet point rewrites, optimization tips, a compatibility score and an overall assessment.

---

## Table of Contents

1. [Features](#features)
2. [Tech Stack](#tech-stack)
3. [How It Works](#how-it-works)
4. [Project Structure](#project-structure)
5. [Prerequisites](#prerequisites)
6. [Installation](#installation)
7. [Environment Variables](#environment-variables)
8. [Usage](#usage)
9. [API Reference](#api-reference)
10. [Response Schema](#response-schema)
11. [Example Output](#example-output)
12. [Error Handling](#error-handling)
13. [Known Issues](#known-issues)
14. [Troubleshooting](#troubleshooting)
15. [Suggested Improvements](#suggested-improvements)
16. [Security Notes](#security-notes)
17. [License](#license)

---

## Features

- Extracts skills from both the resume and the job description.
- Finds **missing skills** in both directions:
  - skills the job wants that the resume lacks;
  - skills the resume has that the job description does not mention.
- Suggests **ATS-optimized bullet points** with reasoning.
- Gives general **ATS optimization tips**.
- Produces a **compatibility score** and a written **overall assessment**.
- Uses a low temperature (`0.2`) for consistent, structured output.
- Never throws: it always returns an object, so callers only need to check `success`.
- Cleans markdown fences (```` ```json ````) from the model output before parsing.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Runtime | Node.js 18+ (built-in `fetch`) |
| Module system | ES Modules (`import` / `export`) |
| AI model | Google Gemini `gemini-2.5-flash` |
| Config | `dotenv` |

---

## How It Works

```
resumeText + jobDescription
        │
        ▼
  buildPrompt()  ──►  strict-JSON prompt with the exact schema
        │
        ▼
  POST to Gemini generateContent (API key in header, temperature 0.2)
        │
        ▼
  Check response.ok  ──► error? log + return { success:false, error }
        │
        ▼
  Extract candidates[0].content.parts[0].text
        │
        ▼
  Strip ```json fences, trim, JSON.parse
        │
        ├── success ──► return parsed analysis
        └── failure ──► return { success:false, raw_model_output }
```

1. `buildPrompt` creates a prompt that tells the model to act as an ATS analyzer and return only JSON matching a fixed schema.
2. `analyzeWithGemini` validates the API key and sends the prompt to the Gemini REST endpoint.
3. The response text is cleaned and parsed into a JavaScript object.
4. Any failure is caught and returned as a `success: false` object.

---

## Project Structure

The module can live anywhere in your backend. A typical layout:

```
your-project/
├── services/
│   └── geminiService.js    # buildPrompt + analyzeWithGemini (this code)
├── routes/
│   └── analyze.js          # (optional) Express route that calls the service
├── .env                    # GEMINI_API_KEY (never commit this)
├── .gitignore
├── package.json
└── README.md
```

---

## Prerequisites

- **Node.js 18 or newer** (needed for the global `fetch`).
- A **Gemini API key** from [Google AI Studio](https://aistudio.google.com/).
- Basic familiarity with `npm`.

Check your Node version:

```bash
node -v
```

---

## Installation

```bash
# 1. Clone or copy the project
git clone <your-repo-url>
cd <your-project-folder>

# 2. Initialize (if not already)
npm init -y

# 3. Install the dependency
npm install dotenv
```

Enable ES modules by adding this to `package.json`:

```json
{
  "type": "module"
}
```

---

## Environment Variables

Create a `.env` file in the project root:

```env
GEMINI_API_KEY=your_gemini_api_key_here
```

| Variable | Required | Description |
|---|---|---|
| `GEMINI_API_KEY` | Yes | API key sent in the `x-goog-api-key` header |

Add `.env` to `.gitignore`:

```
.env
node_modules/
```

---

## Usage

### Basic example

```js
import { analyzeWithGemini } from "./services/geminiService.js";

const resumeText = `
Jane Doe
Full-Stack Developer
Skills: JavaScript, React, Node.js, MongoDB
Experience: Built REST APIs and dashboards for a college project.
`;

const jobDescription = `
We are hiring a Full-Stack Developer with experience in
React, Node.js, TypeScript, Docker and AWS.
`;

const result = await analyzeWithGemini(resumeText, jobDescription);

if (result.success) {
  console.log("Score:", result.analysis.compatibility_score);
  console.log("Missing:", result.analysis.missing_skills.from_resume_for_job_description);
} else {
  console.error("Analysis failed:", result.error ?? "see raw_model_output");
}
```

### Express route example

```js
import express from "express";
import { analyzeWithGemini } from "./services/geminiService.js";

const app = express();
app.use(express.json());

app.post("/api/analyze", async (req, res) => {
  const { resumeText, jobDescription } = req.body;

  if (!resumeText || !jobDescription) {
    return res.status(400).json({ success: false, error: "resumeText and jobDescription are required" });
  }

  const result = await analyzeWithGemini(resumeText, jobDescription);
  res.status(result.success ? 200 : 500).json(result);
});

app.listen(3000, () => console.log("Server running on port 3000"));
```

Test with curl:

```bash
curl -X POST http://localhost:3000/api/analyze \
  -H "Content-Type: application/json" \
  -d '{"resumeText":"...","jobDescription":"..."}'
```

---

## API Reference

### `analyzeWithGemini(resumeText, jobDescription)`

| Parameter | Type | Description |
|---|---|---|
| `resumeText` | `string` | Plain text of the resume |
| `jobDescription` | `string` | Plain text of the job description |

**Returns:** `Promise<object>`. One of three shapes:

| Case | Shape |
|---|---|
| Success | `{ success: true, analysis: { ... } }` |
| Model returned invalid JSON | `{ succes: false, raw_model_output: "..." }` (note the typo, see [Known Issues](#known-issues)) |
| Any other failure | `{ success: false, error: "message" }` |

### `buildPrompt(resumeText, jobDescription)`

Internal helper (not exported). Returns the prompt string with the schema and both input texts embedded.

---

## Response Schema

```json
{
  "success": true,
  "analysis": {
    "resume_skills": ["string"],
    "job_description_skills": ["string"],
    "missing_skills": {
      "from_resume_for_job_description": ["string"],
      "from_job_description_for_resume": ["string"]
    },
    "ats_optimized_bullet_point_improvements": [
      {
        "original_summary": "string",
        "suggested_bullets": ["string"],
        "reasoning": "string"
      }
    ],
    "ats_optimization_tips": ["string"],
    "compatibility_score": 0,
    "overall_assessment": "string"
  }
}
```

| Field | Meaning |
|---|---|
| `resume_skills` | Skills detected in the resume |
| `job_description_skills` | Skills required or preferred by the job |
| `missing_skills.from_resume_for_job_description` | Skills the job wants that the resume lacks |
| `missing_skills.from_job_description_for_resume` | Skills the resume has that the job description does not mention |
| `ats_optimized_bullet_point_improvements` | Rewritten bullets with explanations |
| `ats_optimization_tips` | General advice for passing ATS filters |
| `compatibility_score` | Number indicating resume-to-job match (scale is not defined in the prompt, see [Suggested Improvements](#suggested-improvements)) |
| `overall_assessment` | Short written summary |

---

## Example Output

```json
{
  "success": true,
  "analysis": {
    "resume_skills": ["JavaScript", "React", "Node.js", "MongoDB"],
    "job_description_skills": ["React", "Node.js", "TypeScript", "Docker", "AWS"],
    "missing_skills": {
      "from_resume_for_job_description": ["TypeScript", "Docker", "AWS"],
      "from_job_description_for_resume": ["MongoDB", "JavaScript"]
    },
    "ats_optimized_bullet_point_improvements": [
      {
        "original_summary": "Built REST APIs and dashboards for a college project.",
        "suggested_bullets": [
          "Developed RESTful APIs with Node.js and MongoDB, powering a React dashboard used by 200+ students."
        ],
        "reasoning": "Adds specific technologies and a measurable outcome, which improves keyword matching."
      }
    ],
    "ats_optimization_tips": [
      "Mirror exact keywords from the job description.",
      "Use standard section headings such as Skills and Experience."
    ],
    "compatibility_score": 62,
    "overall_assessment": "Solid foundation in the core stack, but missing TypeScript and cloud/DevOps skills."
  }
}
```

---

## Error Handling

| Situation | What happens |
|---|---|
| `GEMINI_API_KEY` missing | Throws internally, caught, returns `{ success:false, error:"Gemimi api key not found" }` |
| Non-2xx response from Gemini (bad key, quota, wrong model) | Logs the Gemini error body, returns `{ success:false, error:"gemini api error" }` |
| Empty or blocked response | Returns `{ success:false, error:"empty gemini response" }` |
| Model output is not valid JSON | Logs a warning, returns `{ succes:false, raw_model_output }` |
| Network failure | Caught by the outer `catch`, returns `{ success:false, error: err.message }` |

---

## Known Issues

These are small bugs in the current code worth fixing:

1. **Typo `succes`** in the parse-failure return. Callers checking `result.success` get `undefined` instead of `false`. Change it to `success`.
2. **Typo in error message**: `"Gemimi api key not found"` should be `"Gemini api key not found"`.
3. **Typos in logs**: `"gemini appi error"` and `"retruning"`.
4. **Fragile fence stripping**: `.replace(/```json/g, "")` works for most cases but will not handle every formatting variation.
5. **Unused template-literal indentation**: the prompt contains leading whitespace and newlines. This is harmless but adds a few tokens.

---

## Troubleshooting

| Problem | Likely cause | Fix |
|---|---|---|
| `Cannot use import statement outside a module` | Missing `"type": "module"` | Add it to `package.json` |
| `fetch is not defined` | Node version below 18 | Upgrade Node or install `node-fetch` |
| `Gemini api key not found` | `.env` missing or not loaded | Check the file name, location and variable name |
| `gemini api error` with 400/403 | Invalid or restricted API key | Generate a new key in Google AI Studio |
| `gemini api error` with 404 | Model name retired or wrong | Check the current model list and update the URL |
| `gemini api error` with 429 | Rate limit or quota hit | Wait and retry, or add retry logic |
| Always getting `raw_model_output` | Model adding extra text around the JSON | See the improvements below |

---

## Suggested Improvements

- **Force JSON output natively.** Gemini supports a JSON response mode, which makes fence stripping unnecessary:
  ```js
  generationConfig: {
    temperature: 0.2,
    responseMimeType: "application/json"
  }
  ```
- **Define the score scale** in the prompt, for example `"compatibility_score": integer from 0 to 100`.
- **Validate the parsed result** with a schema library such as Zod before returning it.
- **Add retries with backoff** for 429 and 5xx responses.
- **Add a request timeout** using `AbortController`.
- **Validate inputs** (non-empty strings, maximum length) before calling the API.
- **Accept PDF/DOCX uploads** and extract text with a library such as `pdf-parse` or `mammoth`.
- **Move the model name to an env variable** so you can switch models without editing code.
- **Add tests** that mock `fetch` and cover success, bad JSON and API failure.

---

## Security Notes

- Never commit `.env` or hard-code the API key.
- Resumes contain personal data. Avoid logging `resumeText` and be aware that the text is sent to Google's API.
- Do not call this module directly from frontend code, or your API key will be exposed. Keep it on the server.
- Add rate limiting if you expose the route publicly.

---

## License

Add your preferred license here (for example MIT).