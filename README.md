# AI-Integrated Web App

A simple React + Vite application with an OpenAI-powered chat feature.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Create a local environment file:
   ```bash
   cp .env.example .env
   ```
3. Add your OpenAI key to `.env` (replace the placeholder with your real key):
   ```env
   VITE_OPENAI_API_KEY=your_openai_api_key_here
   ```

## Run Locally

```bash
npm run dev
```

## Preview Production Build

```bash
npm run build
npm run preview
```

## Notes for Reviewers

- The repository is safe to review.
- The OpenAI key is not committed.
- Go to `.env` and set `VITE_OPENAI_API_KEY` locally.
- If no API key is provided, the app UI will still load; only the chat API requests will fail.

## Security

This project keeps secrets out of version control using `.env` and `.gitignore`.
