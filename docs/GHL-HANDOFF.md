# LYNCK STUDIO / HighLevel handoff

The independent React/Vite template is maintained in `Camy8701/NEW.YORK.ORANGE`. Build with `npm ci && npm run build`; output is `dist/`.

## Connected AI Studio workspace

Project: [NEW.YORK.ORANGE](https://app.gohighlevel.com/v2/location/dnRBXLtylgDHdNLTmqe7/vibe/projects/1795767160997938499).

GHL generated [Camy8701/orange-york-react](https://github.com/Camy8701/orange-york-react) for two-way synchronization. Its UI explicitly states that importing an existing repository directly is unsupported. The original repository remains independent; changes there are not automatically synchronized into the GHL repository.

The GHL repository retains its platform TanStack runtime and server configuration. The reusable template is in `src/template/`, assets in `public/assets/`, and thin adapters in `src/routes/`. Update those files and push normal commits to `main`; do not rewrite published history. Git sync can be checked under **More → Git**.

Source edits in the original repository must also be copied into `src/template/` in the connected repository. Exclude `main.jsx` from runtime usage; TanStack supplies the document and React entry. App accepts a pathname prop for server rendering.

Configure the form endpoint and replace demonstration content before using this template for a client. Publishing and live CRM delivery remain separate from code synchronization.
