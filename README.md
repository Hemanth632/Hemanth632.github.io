# Hemanth Devarenti

Static portfolio and demo builds for [hemanth632.github.io](https://hemanth632.github.io/).

The root page uses HTML, CSS and JavaScript. Run a local HTTP server from this directory. Each demo expects its own path under the origin.

| Directory | Source | Build |
| --- | --- | --- |
| hourArc | [hourArc](https://github.com/Hemanth632/hourArc) | pnpm build:demo |
| events | [Scheduler](https://github.com/Hemanth632/recurring-event-generator) | pnpm build |
| store | [Storefront](https://github.com/Hemanth632/store-rating-platform) | cd app and run pnpm build --base=/store/ |

Install dependencies with pnpm install --frozen-lockfile before rebuilding. Copy only the generated dist contents to the matching folder. Keep the source repositories as the source of truth.
