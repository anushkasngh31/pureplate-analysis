<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# PurePlate

PurePlate is a mobile-first React app that helps users understand whether a packaged food product is healthy by analyzing its ingredient label using Google Gemini AI.

## What the app does

- Lets the user upload a photo or capture a picture of a food label
- Sends the image to Gemini for analysis
- Extracts the product name when visible
- Scores the product from 0 to 100
- Breaks down ingredients and labels them as SAFE, CAUTION, or AVOID
- Highlights strengths and concerns in the product
- Suggests healthier alternatives
- Saves recent scans locally in the browser for quick review

## Tech stack

- React + TypeScript
- Vite
- Google Gemini API via `@google/genai`
- Lucide icons

## Local setup

### Prerequisites

- Node.js 18+ recommended
- A Google AI Studio API key for Gemini

### 1) Install dependencies

```bash
npm install
```

### 2) Add your Gemini API key

Create a `.env.local` file in the project root if it does not already exist, and add:

```env
VITE_GEMINI_API_KEY=your_gemini_api_key_here
```

You can get the key from Google AI Studio:
https://aistudio.google.com/

### 3) Run the app locally

```bash
npm run dev
```

The app runs on:

- http://localhost:3000

### 4) Build for production

```bash
npm run build
```

Then preview it with:

```bash
npm run preview
```

## Notes

- `.env.local` should never be committed to GitHub.
- The app stores recent scan history in browser local storage, not in a backend database.
- If you do not provide a valid Gemini API key, the analysis call will fail.
