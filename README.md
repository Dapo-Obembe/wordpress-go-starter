# WordPress Go Theme Starter

> A practical starting point for building custom themes for [Pursae](https://pursae.com), WordPress in Go.

Build the front end with Go templates, Tailwind CSS, Vite, Alpine.js, and HTMX. Theme rendering is Go-template based; **this is not a PHP WordPress theme**. If you love HTMX, Alpinejs, Tailwindcss and related too, you'll love this starter theme for WordPress Go.

**Author:** [Dapo Obembe](https://www.dapoobembe.com), founder of [SabiWP](https://www.sabiwp.com)  
**Contact:** [hello@dapoobembe.com](mailto:hello@dapoobembe.com)  
**Platform:** [Pursae](https://pursae.com)

---

## What’s Included

- Go HTML templates for the front page, pages, posts, layout, and reusable components.
- Tailwind CSS v4 with Vite integration and template scanning.
- Alpine.js CSP for interactive menus, theme state, and UI controls.
- A local HTMX script, served as a theme asset rather than bundled from npm.
- Responsive navigation, a persistent light/dark theme toggle, and lazy scroll reveals.
- A production build that writes runtime-ready files to `assets/dist/`.

## Quick Start

You need Node.js supported by Vite 8. This repository contains the theme, not a Pursae site or server.

Install the theme build dependencies and build the assets:

```sh
npm install
npm run build
```

The generated files go to `assets/dist/`. That directory is ignored by Git, so rebuild before creating a theme ZIP.

### Live Development

`npm run dev` is designed for a theme checkout nested three levels below a Pursae project root, normally at `data/themes/<theme-slug>`. It starts the Vite watcher, the Pursae server via the host project's `start.sh`, and BrowserSync. `start.sh` isn't in this starter theme because Pursae can can be installed and setup differently. So you may want to modify the package.json script to match your setup. To use it, clone this repository into a local Pursae project, then run the npm commands from the theme directory:

```sh
cd /path/to/pursae/data/themes
git clone https://github.com/Dapo-Obembe/wordpress-go-starter.git theme-name
cd theme-name
npm install
npm run dev
```

Open **http://localhost:3000** for the cache-busted preview. BrowserSync proxies Pursae at `http://localhost:8081` or whatever your local url is and removes its immutable asset cache headers during development. Use port `3000` while editing; the direct Pursae URL may keep serving cached theme assets. If your theme checkout is not inside `data/themes/<slug>`, adjust the `nodemon` command in `package.json` to point to your Pursae project.

## Theme Layout

Paths below are relative to the root of this repository.

| Path                  | Purpose                                                                        |
| --------------------- | ------------------------------------------------------------------------------ |
| `theme.json`          | Theme identity, menu locations, runtime styles/scripts, and font preloads.     |
| `templates/`          | Go HTML templates; reusable partials live in `templates/components/`.          |
| `src/css/app.css`     | Tailwind entry point and theme-level styles.                                   |
| `src/css/components/` | Component styles imported by the CSS entry point.                              |
| `src/js/app.js`       | JavaScript entry point; registers Alpine stores and global behavior.           |
| `src/js/components/`  | Reusable JavaScript modules.                                                   |
| `src/js/stores/`      | Alpine stores for shared UI state.                                             |
| `public/`             | Static source assets copied into the build output by Vite.                     |
| `assets/`             | Files served as part of the installed theme, including fonts and built assets. |
| `assets/dist/`        | Generated CSS and JavaScript. Recreated by Vite and ignored by Git.            |

## Making It Yours

1. **Give the theme its own identity.** Update `slug`, `name`, `version`, `description`, `author`, and any asset paths in `theme.json`. Keep the slug unique. When replacing an already installed package, use a higher version.
2. **Edit the Go templates.** Start with `templates/front-page.html`, `templates/page.html`, or `templates/index.html`; shared layout and components are under `templates/`. Use Go template expressions such as `{{.Title}}` and `{{template "header" .}}`, not PHP tags.
3. **Add presentation styles.** Edit `src/css/app.css` or add a component stylesheet and import it from `src/css/components/index.css`. Tailwind scans `templates/`; if a utility class is constructed dynamically and does not appear literally in a scanned file, safelist it with Tailwind’s `@source inline(...)`.
4. **Add browser behavior.** Put reusable modules in `src/js/components/` or stores in `src/js/stores/`, then register/import them from `src/js/app.js`. Alpine is configured with its CSP build, so prefer registered Alpine data/stores over inline JavaScript expressions.
5. **Add static/vendor files.** Put source files in `public/`; Vite copies them into `assets/dist/`. Register runtime scripts and styles in `theme.json`. Use script `deps` when one registered script must load before another.
6. **Build and preview.** Run `npm run dev` while developing and `npm run build` before packaging.

The theme intentionally owns markup, styling, and browser behavior. Put site-specific Go behavior—custom data, routes, integrations, or business rules—in a first-party Pursae plugin, rather than in the theme or a fork of Pursae core.

For scroll-reveal class names and usage examples, see [`reveal-classes.md`](reveal-classes.md).

## Package and Install

Build first so `assets/dist/` exists, then create a ZIP from this repository root. The archive must contain `theme.json` at its root:

```sh
npm run build
zip -r /tmp/awc-go-theme.zip theme.json templates assets
```

Install and activate the package using the Pursae CLI from the site project's root, with the same environment and database as the running site:

```sh
pursae theme install /path/to/awc-go-theme.zip --activate
```

If the Pursae project provides a `start.sh` wrapper that loads its environment, invoke the CLI through that wrapper instead:

```sh
cd /path/to/pursae
./start.sh theme install /path/to/awc-go-theme.zip --activate
```

Pursae can also install a theme from its library by slug. Packages replace an existing installed theme only when the incoming version is higher, so increment `version` in `theme.json` before publishing updates. A package installed after a server has started may require a server restart before it is available to that process; activating an installed theme switches the active theme and purges the page cache.

## Useful Commands

Run npm commands from this repository root. Run Pursae CLI commands from the site project root, with that site's environment loaded.

| Command                                 | Use                                                                |
| --------------------------------------- | ------------------------------------------------------------------ |
| `npm install`                           | Install the theme’s development dependencies.                      |
| `npm run dev`                           | Watch/build assets, run Pursae, and serve the BrowserSync preview. |
| `npm run build`                         | Create production assets in `assets/dist/`.                        |
| `pursae theme list`                     | List themes installed in the current site.                         |
| `pursae theme activate <slug>`          | Activate an installed theme.                                       |
| `pursae theme install <zip> --activate` | Install and activate a theme package.                              |

## Before Publishing

Keep site credentials and runtime data in the Pursae project, not in this theme repository. Do not commit `.env` files, databases, private uploads, backups, `node_modules/`, or generated local data. `assets/dist/` is deliberately Git-ignored; build it before packaging a release. If contributors need environment guidance, document it in the Pursae project or provide a separate example with placeholder values only.

## Author

**Dapo Obembe**  
Founder of [SabiWP](https://www.sabiwp.com)  
[hello@dapoobembe.com](mailto:hello@dapoobembe.com) · [dapoobembe.com](https://www.dapoobembe.com)
