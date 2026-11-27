# LYNCK STUDIO / HighLevel handoff

This is a React/Vite frontend. Build with `npm ci && npm run build`; output is `dist/`. The source of truth is the repository, with local images/fonts in `public/assets`.

HighLevel's official [Git Sync documentation](https://help.gohighlevel.com/support/solutions/articles/155000009214-how-to-use-git-sync-in-ai-studio) and [release announcement](https://ideas.gohighlevel.com/changelog/ai-studio-git-sync-with-github) confirm React/Vite support and synchronization of external commits, dependencies, lockfiles and binary assets.

The documented connection flow starts inside an AI Studio project under **More → Git**, connects an account, and creates a private repository for that project. These sources do not establish a direct import flow for any arbitrary pre-existing GitHub repository. Do not assume that pushing this repository alone creates an AI Studio project.

When integrating into LYNCK STUDIO:

1. Check the available Git/import controls in the intended AI Studio project.
2. If an existing-repository import is offered, select `Camy8701/NEW.YORK.ORANGE`, branch `main`, and build the Vite project.
3. If the account only offers the documented create-repository flow, create a new empty React/Vite project, connect Git Sync, and identify its generated repository. Transfer this template's source into that repository without replacing an unrelated project's content or history. That repository transfer has not been performed here.
4. Pull the external commit, wait for the preview build, and use **Update preview**. Inspect every route before publishing.
5. Configure the form endpoint and replace demonstration content as appropriate. Publishing and live CRM delivery are separate from code synchronization.

No AI Studio project was created, modified, or published during this repository task. An end-to-end AI Studio import test is still required in the account.
