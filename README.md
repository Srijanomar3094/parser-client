Contract Intelligence Parser - Frontend (Next.js + antd)

Quickstart

1) Requirements
- Node 18+
- Backend running at http://localhost:8000

2) Environment

Create a .env.local if you need to override the API base:

```
NEXT_PUBLIC_API_BASE=http://localhost:8000
```

3) Install and run

```
npm install
npm run dev
```

Open http://localhost:3000

Pages
- /upload: Upload a PDF (<= 50MB). On success, navigates to detail and auto-polls.
- /contracts: Contracts list with status filter, pagination, view/download actions.
- /contracts/[id]: Detail page with status polling until complete, shows parsed sections and gaps.

Tech Notes
- antd components for layout and UI
- Central axios client in lib/api.js
- Status polling with setInterval (1.5s)
- Graceful handling of 409 on detail via status polling
# parser-client
