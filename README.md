# Medical Appointment Graph

A small LangGraph.js project that classifies appointment requests and schedules or cancels appointments through an in-memory mock service. It uses an OpenRouter-compatible chat model to extract request details and generate patient responses.

## Requirements

- Node.js 24.10 or newer
- An OpenRouter API key

## Setup

```powershell
npm install
Copy-Item .env.example .env
```

Add your key to `.env`:

```env
OPENROUTER_API_KEY=your_openrouter_api_key
```

LangSmith tracing settings in `.env.example` are optional.

## Run

Start the HTTP API:

```powershell
npm start
```

The server listens on `http://localhost:3000`. Send a question of at least 10 characters:

```powershell
curl.exe -X POST http://localhost:3000/chat `
  -H "Content-Type: application/json" `
  -d '{"question":"Schedule an appointment with Dr. Ana tomorrow at 2pm for Maria"}'
```

Run the graph with LangGraph Studio:

```powershell
npm run langgraph:serve -- --no-browser
```

To connect Studio through a temporary Cloudflare tunnel (useful when the browser blocks local HTTP connections):

```powershell
npm run langgraph:serve -- --tunnel --no-browser --port 2025
```

The tunnel makes the local development API reachable through a temporary public URL. Stop the command with `Ctrl+C` when finished.

## Workflow

`identifyIntent` extracts the intent and appointment details. The graph routes to `schedule` or `cancel`, then `message` generates a response. Unknown requests go directly to `message`.

The sample professionals and appointments live in memory in `src/services/appointmentService.ts`; changes are lost when the server restarts.

## Tests

```powershell
npm test
```

MIT license.
