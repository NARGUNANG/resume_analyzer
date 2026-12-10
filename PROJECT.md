# Project: ResumeIQ – AI-Powered Resume Analyzer

## 1. Project Goal

Build a web application that analyzes a candidate's resume against a job
description. The application should:

- Accept a resume in PDF format and a pasted job description.
- Extract and analyze resume content on the backend.
- Calculate a transparent match score from 0 to 100.
- Identify matched and missing required skills.
- Identify matched and missing preferred skills.
- Generate 3–5 improved resume bullet points.
- Provide actionable resume improvement suggestions.

The score is an application-generated comparison score. Do not present it as
an official ATS score.

## 2. Technology Stack

### Frontend

- React
- Vite
- JavaScript
- HTML
- Plain CSS

### Backend

- Node.js
- Express.js
- JavaScript

### Database

- MongoDB Atlas is optional for the initial MVP. Add persistence only if time
  permits and after the core workflow works.

### AI

- Google Gemini API, called only from the backend.
- Keep the API key exclusively in backend environment variables. Never put it
  in frontend code or commit it to GitHub.

### Resume processing

- PDF upload only for the initial MVP.
- Extract PDF text on the backend.
- Validate the uploaded file type and size on the server.

## 3. Analysis and Scoring Logic

The core analysis must use deterministic application logic and must continue
to work if Gemini is unavailable.

1. Extract and normalize skills and keywords from the job description.
2. Classify them as required or preferred using the wording and context in the
   description. Keep the classification rules consistent and testable.
3. Extract and normalize resume text, then compare it with the identified
   skills. Use case-insensitive matching and explicit normalization or aliases
   where needed; do not treat unrelated partial-word matches as a skill match.
4. Return matched and missing skills separately for both categories.
5. Calculate and show the score using the formula below.

### Match score formula

For each category, calculate coverage as:

`coverage = matched skills in category / total identified skills in category`

Calculate the score according to which categories contain identified skills:

- If both categories contain skills:
  `score = round(100 * (0.7 * required coverage + 0.3 * preferred coverage))`
- If only required skills exist:
  `score = round(100 * required coverage)`
- If only preferred skills exist:
  `score = round(100 * preferred coverage)`

If the job description contains no identified skills in either category,
return a score of `0` and explain that there were no identifiable skills to
compare. In all cases, keep the score between 0 and 100 and round it to an
integer. The UI should make clear that this is a deterministic ResumeIQ match
score, not an official ATS score.

Use Gemini for contextual tasks only:

- Rewrite resume bullet points, generating 3–5 suggestions.
- Suggest actionable resume improvements.
- Provide contextual feedback.

Gemini failures must not prevent the deterministic score or skill comparison
from being returned. Handle unavailable AI-generated results gracefully and
make it clear when those optional results could not be generated.

## 4. Project Structure

Keep the frontend and backend separated. Use this structure unless technical
needs justify a documented adjustment:

```text
resume_analyzer/
├── client/
│   ├── src/
│   ├── public/
│   └── package.json
├── server/
│   ├── controllers/
│   ├── routes/
│   ├── services/
│   ├── middleware/
│   ├── config/
│   ├── .env
│   ├── .env.example
│   └── package.json
├── PROJECT.md
├── README.md
└── .gitignore
```

The structure above describes the intended project organization; it does not
assert that these application files have already been implemented.

## 5. API Requirements

### `POST /api/analyze`

Accept `multipart/form-data` containing:

- `resume`: the candidate's PDF file.
- `jobDescription`: pasted job description text.

Validate both inputs, enforce the server-side PDF upload size limit, and
extract resume text on the backend.

Return JSON containing:

- `matchScore` (integer from 0 to 100).
- `matchedRequiredSkills`.
- `missingRequiredSkills`.
- `matchedPreferredSkills`.
- `missingPreferredSkills`.
- `rewrittenBulletPoints` (3–5 items when Gemini results are available).
- `improvementSuggestions`.

The deterministic results must remain available when Gemini is unavailable;
represent unavailable optional AI results clearly rather than failing the
whole analysis.

### `GET /api/health`

Return a response indicating the backend health status.

## 6. Coding Rules

- Write clean, beginner-readable JavaScript.
- Use small, reusable functions.
- Provide meaningful error handling and validate all user inputs.
- Never hardcode secrets; use environment variables.
- Never commit `.env` files. Keep `.env.example` limited to placeholder
  variable names and non-secret example values.
- Use plain CSS.
- Keep frontend and backend responsibilities separate.
- Avoid unnecessary dependencies and features.

## 7. Security and Privacy

- Validate PDF uploads on the server and enforce a reasonable upload size
  limit (initial default: 5 MB).
- Do not expose API keys to the frontend or commit them.
- Do not unnecessarily retain extracted resume text.
- Never commit personal resume data.
- Handle Gemini and other API failures gracefully without losing deterministic
  analysis results.

## 8. Out of Scope for the Two-Day MVP

- User authentication.
- DOCX upload.
- Admin dashboard.
- Job application tracker.
- Complex subscription or payment systems.
- Advanced ATS integrations.

## 9. Development Priority

Prioritize completing and verifying this end-to-end workflow:

**PDF upload → backend text extraction → job description analysis → match
score → matched/missing skills → results display**

After the core workflow works, integrate Gemini for bullet rewriting and
improvement suggestions. Add MongoDB history and deployment only after the
core workflow works.

## 10. AI Coding Assistant Instructions

Before modifying any code:

1. Read this `PROJECT.md`.
2. Inspect the existing project structure.
3. Follow the architecture and technology stack defined here.
4. Do not silently change the technology stack.
5. Explain major changes before implementing them.
6. Avoid overwriting existing working code without permission.
