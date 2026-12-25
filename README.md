# Tinta

A web app to read and create manga and vertical-scroll comics (webtoon style).

## Idea

- **Read**: browse series, open a chapter and read it as one vertical strip, optimised for mobile.
- **Create**: authors create a series, upload chapter pages (images), reorder them and publish.
- **Follow**: readers follow series, keep their reading progress and get notified of new chapters.
- **Interact**: likes and comments per chapter.

## Planned stack

- Next.js (App Router) + TypeScript + Tailwind CSS
- Look: pink canvas, black terminal-style windows with hard shadows, cyan accents, Orbitron + Share Tech Mono
- Supabase: auth, Postgres and Storage for chapter images

## Roadmap

1. Data model: series, chapters, pages, follows, reading progress.
2. Vertical chapter reader with lazy-loaded images.
3. Auth and author profile.
4. Creator studio: new series, upload and reorder pages, publish a chapter.
5. Library: followed series and "continue reading".
6. Comments and likes.

## Development

```bash
npm install
npm run dev
```

Open http://localhost:3000.
