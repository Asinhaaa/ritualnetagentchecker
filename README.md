# Ritual Agent Checker

A fast, lightweight tool to check Ritual agent deployment ranks. Search any agent address to instantly see its rank, type, and last activity block.

**Live Demo:** https://ritualnetagentchecker.vercel.app

## Features

- ✨ **Instant Search** - Search 1,328+ agents with zero latency
- 📦 **No External APIs** - All data bundled locally, works completely offline after load
- ⚡ **Lightning Fast** - Pure client-side search, instant results
- 🎨 **Ritual Network Theme** - Matches Ritual's official design language
- 📱 **Fully Responsive** - Works on mobile, tablet, and desktop
- 🔗 **Copy to Clipboard** - One-click address copying

## Quick Start

### Local Development

```bash
# Install dependencies
pnpm install

# Start dev server
pnpm run dev

# Build for production
pnpm run build
```

### Deployment to Vercel

See [DEPLOYMENT.md](./DEPLOYMENT.md) for complete GitHub OAuth and Vercel setup instructions.

## Technology Stack

- **Frontend:** React 19 + TypeScript
- **Styling:** Tailwind CSS 4 + shadcn/ui
- **Data:** Local JSON (1,328 agents, 135 KB)
- **Hosting:** Vercel (automatic GitHub deployments)

## Project Structure

```
client/
├── src/
│   ├── pages/
│   │   └── Home.tsx          # Main search interface
│   ├── index.css             # Ritual theme colors
│   └── App.tsx               # Router setup
├── public/
│   └── agents-data.json      # All agent data (bundled)
└── index.html
```

## Data Source

Agent data is sourced from the Ritual Foundation Explorer and bundled locally. The data includes:
- Agent address
- Deployment rank (1-1,328)
- Agent type (Persistent/Sovereign)
- Last activity block

## Support

Built by [@ramx_ai](https://twitter.com/ramx_ai)

**Donate:** `0x89A90a333092DEbca4BD664Cd9A000F61f701744` (Ethereum/USDC)

## License

MIT
