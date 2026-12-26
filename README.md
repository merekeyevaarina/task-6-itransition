# Movie Store

A single-page showcase of a movie store. All movies, reviews and trailer scripts are generated on the server from a seed; nothing is stored in a database and no sign-in is required.

## Features

- Regions: English (USA) and German (Germany).
- Custom or random seed of up to 20 digits.
- Average likes and reviews per movie from 0 to 10, fractions included.
- Table view with pagination and gallery view with infinite scrolling.
- A short animated trailer with sound for every movie.

## Run

Node.js 22 is recommended.

```bash
npm ci
npm run dev
```

Open http://localhost:3000.

Production with Docker (set `APP_PORT` to change the port):

```bash
docker compose up --build
```

Checks:

```bash
npm run lint
npm run build
```

## Stack

Next.js, React, TypeScript, React Bootstrap, Faker, seedrandom and Zod.

## API

`GET /api/movies` returns one batch of 20 movies.

| Parameter | Value | Default |
|---|---|---|
| `locale` | a folder name from `src/locales` | `en-US` |
| `seed` | 1 to 20 digits | `58933423` |
| `page` | positive integer | `1` |
| `likes` | 0 to 10 | `3` |
| `reviews` | 0 to 10 | `3` |

## Reproducibility

Every value has its own random stream, keyed by seed, region, page, position in the page and the name of the value. So the same input always gives the same movie, changing likes leaves everything else as it was, and changing the review average only adds or removes reviews.

A fraction is applied probabilistically: an average of 3.7 gives 3 items, plus one more with a probability of 0.7.

Results stay identical for the same version of the code, the dictionaries and Faker.

## Regions

Region data lives in `src/locales/<code>`:

- `ui.json` holds the interface strings, including the application name and description.
- `movies.json` holds the Faker locale, genres with their clip themes, title patterns and words, review sentences and trailer captions.

To add a region, create a new folder with both files and rebuild the application. Both files are validated with Zod.

The bundled trailer fonts cover Latin and Cyrillic scripts, and long captions wrap at spaces.

## Trailers

The server builds the trailer script: clips, their start, speed, zoom and color grade, transitions, caption animations and the soundtrack notes. The browser plays it with a small renderer of its own on Canvas and the Web Audio API, so no video has to be encoded and playback starts as soon as the clips load.

Clips are stored in `public/clips` as `<id>.mp4` with a matching `<id>.jpg` still, and are grouped by theme in `src/config/clips.ts`.

## Project structure

```
src/
  app/        page, layout and the API route
  features/   generator, movies, settings, trailer
  lib/        random streams, locale loading, HTTP and validation helpers
  config/     constants
  locales/    region data
  types/      shared types
```
