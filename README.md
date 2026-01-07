# Ziely Platform Email

Ziely backend for processing emails using Genkit, Firebase Functions, and Firestore.

## Getting Started

### Prerequisites

- Node.js (v24 recommended)
- Firebase CLI
- Genkit CLI (`npm install -g genkit`)

### Installation

```bash
cd functions
npm install
```

### Environment Configuration

Configure your environment variables in the `functions` directory. You can use a `.env` file or `.env.local` (for local development, excluded from git).

The following keys are required:

- `GOOGLE_GENAI_API_KEY`: Your Google AI SDK API key (from [AI Studio](https://aistudio.google.com/app/apikey)).

### Local Development

To start the Genkit Developer UI and work with flows locally:

```bash
cd functions
npm run genkit:dev
```

This will:
1. Load environment variables from `.env` and `.env.local`.
2. Start the Genkit runtime using `tsx`.
3. Open the Developer UI at `http://localhost:4000`.

## Deployment

To deploy the functions to Firebase:

```bash
cd functions
npm run deploy
```

## Versioning

This project uses semantic versioning. Versioning and dependencies are managed within the `functions/package.json` file.
