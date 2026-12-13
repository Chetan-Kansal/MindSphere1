# MindSphere

Type a topic and MindSphere turns it into an interactive flowchart you can explore. Click any node to expand it into more detail, and export the result as an image or PDF.

## How it works

- `app/api/generate` sends your topic to an OpenAI-compatible model and asks for the flowchart as structured JSON.
- `app/api/expand` does the same for a single node, so you can drill into one branch at a time.
- The graph is drawn with React Flow, using custom nodes for formulas (LaTeX), funnels and speaker notes.
- Light and dark themes, a minimap, and PNG/PDF export.

## Running it

```bash
npm install
echo "OPENAI_API_KEY=sk-..." > .env.local   # OPENAI_BASE_URL is optional
npm run dev
```

Development notes from building it are in `notes/`.
