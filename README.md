# NexaFlow AI — Multi-Agent Company Intelligence System

A premium multi-agent AI system that simulates a real company. Give one task — 9 specialized AI agents collaborate to research, analyze, strategize, validate, and deliver a professional report.

## Features

- **9 Specialized AI Agents** — CEO, Research, Technical, Finance, Risk, Analyst, Strategy, Quality Review, Report
- **Parallel Execution** — Research, Technical, Finance & Risk agents run simultaneously
- **Live Meeting Room** — Real-time agent discussion feed with animated messages
- **Quality Feedback Loop** — If quality score < 88%, outputs are sent back for refinement
- **Final Report Modal** — Professional report with copy & download options
- **Premium UI** — Dark theme, glassmorphism, gradient text, particle animations
- **Responsive Design** — Works on desktop, tablet, and mobile
- **Zero Dependencies** — Pure HTML, CSS, JavaScript — no backend or API required

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Structure | HTML5 |
| Styling | Vanilla CSS (glassmorphism, gradients, animations) |
| Logic | Vanilla JavaScript (async/await, Promise.all) |
| Fonts | Google Fonts (Inter, JetBrains Mono) |
| Backend | None required |

## Folder Structure

```
ai-agent/
├── index.html      # Main HTML page
├── style.css       # Complete styling
├── agents.js       # Agent definitions (9 agents)
├── pipeline.js     # Pipeline orchestration engine
├── app.js          # UI controller & particle canvas
└── README.md       # This file
```

## How to Run

1. Clone or download this repository
2. Open `index.html` in any modern browser
3. Enter a task or click a sample chip
4. Click **Execute Pipeline** and watch the agents work!

No server, no npm, no build step required.

## Pipeline Flow

```
User Task Input
      ↓
CEO Agent (task breakdown)
      ↓
┌─────┼─────┬─────┐
│     │     │     │  ← Parallel
Research  Technical  Finance  Risk
│     │     │     │
└─────┼─────┴─────┘
      ↓
Analyst Agent (synthesis)
      ↓
Strategy Agent (execution plan)
      ↓
Quality Agent (validation)
      ↓
Score < 88%? → Feedback loop → Strategy + Risk re-run
      ↓
Report Agent (final compilation)
      ↓
Final Report Modal
```

## Future Scope

- Connect to real LLM APIs (OpenAI, Claude, Gemini)
- Add user authentication and task history
- Backend with FastAPI + PostgreSQL
- Vector database for memory (Pinecone/ChromaDB)
- PDF export and email delivery
- Real-time WebSocket streaming

## License

MIT — Free for personal and commercial use.
