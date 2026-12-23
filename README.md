# Socratica website

The site at [socratica.info](https://socratica.info), built with Astro and React and hosted on Cloudflare Workers. Every page is prerendered.

`socratica.info/webring` is a separate Worker, in the [webring](https://github.com/Socratica-Org/webring) repository.

## Map locations

`src/data/locations.json` lists the nodes on the map, and `/map.json` serves it. The Slack bot in [socratica-map-slack-bot](https://github.com/Socratica-Org/socratica-map-slack-bot) commits to this file directly, so keep its path and formatting as they are.

## Develop

```sh
npm install
npm run dev
```

The map needs a Mapbox public token. Put it in `.env` as `PUBLIC_MAPBOX_ACCESS_TOKEN`. In production it is a variable of the Cloudflare build.

## Scripts

| Command                  | Action                                |
| ------------------------ | ------------------------------------- |
| `npm run dev`            | Local dev server                      |
| `npm run build`          | Production build                      |
| `npm run preview`        | Serve the production build locally    |
| `npm run check`          | Type-check                            |
| `npm run format`         | Prettier                              |
| `npm run generate-types` | Regenerate the Worker's binding types |

## Deploy

Cloudflare builds and deploys every push to `main`, with the settings in `cloudflare.config.ts`. To deploy by hand:

```sh
npm run build
npx cf deploy --prebuilt
```
