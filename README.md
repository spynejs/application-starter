# Application Starter

A minimal SpyneJS application template: an entry point, a root view, and a
hello-world component demonstrating text, an image, a link, and a webfont. Use
it as the starting point for a new application.

For a template that already includes pages, navigation, and UI components, see
[application-shell](https://github.com/spynejs/application-shell).

## Requirements

Node.js 22.15 or newer.

## Getting started

```bash
git clone https://github.com/spynejs/application-starter.git my-app
cd my-app
rm -rf .git && git init
npm install
npm start
```

`npm start` runs the webpack dev server with hot reload.

## Scripts

| Script | Description |
| --- | --- |
| `npm start` | Development server with hot reload |
| `npm run build` | Production build into `dist/` |
| `npm run build:apache` | Production build with an Apache `.htaccess` |
| `npm run build:static` | The build to deploy: the production build, and one HTML file for each page |
| `npm run build:static:full` | Optional: draws in a browser the pages the static build reports as incomplete |
| `npm test` | The Grammar check, then unit tests via Web Test Runner |
| `npm run lint` | ESLint |
| `npm run lint:fix` | ESLint with autofix |
| `npm run format` | Prettier over `src/` |

## Structure

```
src/
  app/
    channels/      Channels — event flow and application state
    components/    ViewStreams — the hello-world component lives here
    traits/        SpyneTraits — reusable behaviour
  scss/            Styles
  static/          Data, fonts, and images
  tests/           Unit tests
  index.js         Application entry: config, channels, and the root view
```

SpyneJS separates rendering (`ViewStream`), event flow (`Channel`), and
behaviour (`SpyneTrait`). Components are organised by those roles rather than by
feature.

## Working with an AI agent

The project installs [`@spynejs/grammar`](https://www.npmjs.com/package/@spynejs/grammar),
the SpyneJS Grammar: the reference an agent reads before it writes SpyneJS
code. `AGENTS.md` and `CLAUDE.md` point an agent to it, and `npm test` checks
that they name the installed version.

## Generating modules

With [spyne-cli](https://github.com/spynejs/spyne-cli) you can generate new
modules inside this project:

```bash
npx spyne-cli
```

## Deployment

`npm run build:static` writes the site to deploy into `dist/`: the single-page
application, and beside it one HTML file for each page with that page's own
address and text, so that search engines, link previews and agents that do not
run JavaScript can read it. Set the site's address first, as `site.url` in
`src/static/data/app.model.json`, and list each route's address in
`site.routes` as you add it.

A host must serve a page's own file where there is one, `index.html` for every
other application route, and static assets directly. See
[HOSTING.md](HOSTING.md) for the rule and for platform configuration.

## License

Source code: MIT — see [LICENSE](LICENSE). Two things are excluded: the bundled
Inter fonts, under the SIL Open Font License 1.1, and the robot image, "Robot"
by Kalinin Ilya from Noun Project, under CC BY 3.0. See [NOTICE.md](NOTICE.md).
