# How this repo is checked and published

This repo has two sites. Each one uses the API of the same branch.

| Branch | Site | API |
|---|---|---|
| `develop` | https://team-c-dev-dashboard.digisou-training.online | `https://team-c-dev-api.digisou-training.online` |
| `main` | https://team-c-dashboard.digisou-training.online | `https://team-c-api.digisou-training.online` |

The pipeline publishes them. Nobody uploads files by hand.

## What happens

1. You push a branch and open a Pull Request. The pipeline starts (see the **Actions** tab). It installs the packages and runs `npm run build`. The result shows in the Pull Request.
2. Every push or merge to `develop` is published to the develop site. You can push to `develop` directly.
3. `main` is protected: a Pull Request, a teammate approves, and you merge. Then `main` is published to the main site.

To publish, the server takes the branch, builds it, and switches the site to the new build. The full log is in the Actions tab.

If the build fails, the site keeps showing the last version that worked.

Only one pipeline runs at a time on the server, so yours may wait a few minutes. A job is stopped after 15 minutes.

## What the project needs

- `package.json` at the top of the repo, with a `build` script (`npm run build`).
- `package-lock.json` committed, so everyone gets the same packages.
- The build must write the site to the folder `dist` (the Vite default), with `index.html` inside.
- Node.js 24 is used. For another version, add a file `.nvmrc` with one line, for example `22` (22, 24 and 26 are available).

## The address of the API

Do not write the API address in the code. The server gives it to the build in the variable `VITE_API_URL`: the develop API for the develop site, the main API for the main site.

```js
const api = import.meta.env.VITE_API_URL;
```

On your own computer, put it in a file `.env.local` (do not commit this file):

```
VITE_API_URL=http://localhost:8000
```

## Good to know

- Page addresses made by React Router work: an address the server does not know gets `index.html`.
- The site has no server code. Anything secret must stay in the backend.
- Do not change the files in `.forgejo/workflows/` unless your trainer asks for it.
