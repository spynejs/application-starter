# AGENTS.md — application-starter

This is a SpyneJS application. **Before writing or modifying any SpyneJS code in this repo, read `node_modules/@spynejs/grammar/AGENTS.md`** — it is the working contract for the SpyneJS Grammar installed with this project (`@spynejs/grammar`, stackVersion v50-r12): the fetch discipline, the ambient rules, and the task-recognition table that routes a task to the cards and records that govern it. The Grammar itself lives under `node_modules/@spynejs/grammar/grammar/` — `trees.md` routes a task, `cards/` are the operations, `records/` are the constructions, `01-mental-model.md` is what kind of thing everything is; `manifest.json` at the package root is the machine-readable index.

If `node_modules/@spynejs/grammar` is missing, run `npm install` first — the Grammar is a declared devDependency, and SpyneJS code should not be authored without it.

## This repo specifically

- This is the minimal template: an entry file, a root view, and one hello-world view. `src/index.js` is the application's spine — the `SpyneApp.init` config, every channel registration, and the root render. A new channel or a route tree is declared there.
- `src/app/components/` holds the views, `src/app/traits/` the methods they run (a view carries its constructor and its declarations only), and `src/app/channels/` any channel of the application's own.
- The hello-world text and image are data: `src/static/data/hello-world.json`, fetched by `CHANNEL_HELLO_WORLD` and drawn by `src/app/components/templates/hello-world.tmpl.html`.
- Imports use the aliases in `webpack.config.js` (`components/…`, `traits/…`, `channels/…`, `data/…`). `web-test-runner.config.js` mirrors them; keep the two lists the same.
- `npm start` — dev server; `npm test` — the Grammar check, then the web-test-runner suite; `npm run build` — production build.
- `debug` in `src/index.js` follows the build: on under `npm start`, off in `npm run build`, and the console plugin loads the same way. The framework's warnings are written only while debug is on, so read them under `npm start`, not in a build.
