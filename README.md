# Arcadia Music Labs — Listening Station

**Live:** https://mirgadia-bot.github.io/enosentra-station/

The official **Arcadia Music Labs** Label Listening Station — one refined place to listen to every
release from the label with playable Spotify and YouTube embeds.

*"Story is alive in the music."*

- Founding artist: **enosentra** — https://open.spotify.com/artist/4MKgRTEYrfeQdI6h3dPcb3
- YouTube: https://www.youtube.com/@enosentra-music

## Features

- **Label roster** — artist cards generated from the `ARTISTS` array (currently showcasing the
  founding artist, ready for the next signings)
- **Featured player dock** with a Spotify / YouTube toggle for every track (Spotify by default)
- **Prev / Next / Shuffle** transport controls + **Copy track link** (with toast)
- Crisp Now Playing metadata: artist · title · genre · date
- **Catalog search** (title / mood / tag / artist) plus genre & mood filter chips with live counts
  (All, Spotify, Chill / Indie, Folk / Ballad, Pop / Electronic, Jazz / Hip-Hop, Holiday)
- Responsive track grid with cover art, artist name and source badges
- Deep links: `#<track-id>` opens that track in the player (e.g. `/#o-santa`)
- Open Graph / Twitter preview image for KakaoTalk and other messengers
- **Visitor ledger** — a footer plaque showing total + today visits, read from the free,
  keyless Abacus counting API (`abacus.jasoncameron.dev`); one hit per tab session
  (`sessionStorage`), local previews never increment, and the plaque stays hidden if the API
  is unreachable
- Pure static HTML/CSS/JS — no backend, no build step

## Structure

```
index.html            page markup + meta tags
styles.css            "midnight listening room" theme (warm gold / cool periwinkle accents)
app.js                ARTISTS + TRACKS catalog data, roster, filters, search, dock player
assets/arcadia-logo.png    official Arcadia Music Labs logo — transparent PNG (hero)
assets/arcadia-emblem.png  official arch emblem — transparent PNG (navbar, footer, icons)
assets/favicon.png         favicon (128×128, emblem on midnight)
assets/apple-touch-icon.png  180×180 home-screen icon (emblem on midnight #0B0E17)
assets/og-image.jpg        1200×630 social preview
assets/enosentra-logo.jpg  512×512 official enosentra artist logo (from the Suno artist profile)
assets/covers/        640×640 cover art
.nojekyll             keep for GitHub Pages
```

## Adding a new artist

1. Append an entry to the `ARTISTS` array at the top of `app.js`:

   ```js
   {
     id: "artist-slug",
     name: "Artist Name",
     role: "Artist",                       // e.g. "Founding Artist" / "New Signing"
     tagline: "한 줄 소개.",
     taglineEn: "One-line English tagline.",
     bio: "짧은 공개 바이오.",
     spotify: "https://open.spotify.com/artist/…",
     youtube: "https://www.youtube.com/@…",
     avatar: "",                           // optional: "assets/artists/artist-slug.jpg" (square, ≥240px)
     accentFrom: "#f2b980",
     accentTo: "#8ea2ff"
   }
   ```

2. That's it — a new roster card is rendered automatically, the hero artist count updates, and as
   soon as there are two or more artists, **artist filter chips** appear in the catalog (with one
   artist, a single artist badge is shown instead).
3. Drop an optional square avatar at `assets/artists/<id>.jpg`; without one, a serif monogram is
   drawn from the artist's first letter.

## Adding a new track

1. Add an entry to the `TRACKS` array in `app.js`:

   ```js
   {
     id: "track-slug",            // used for #hash deep links and the cover filename
     artistId: "enosentra",       // must match an id in ARTISTS
     title: "Track Title",
     spotify: "SpotifyTrackId",   // optional but recommended
     youtube: "YouTubeVideoId",   // optional but recommended
     cover: "assets/covers/track-slug.jpg",
     tag: "Folk / Ballad",        // drives the genre/mood chips + search
     desc: "Short public descriptor",
     date: "2026-12-22"           // YYYY-MM-DD ("" shows the year)
   }
   ```

2. Drop a 640×640 cover into `assets/covers/` using the same `id` filename.
3. Track counts, filter counts, roster counts, Prev / Next / Shuffle and search all pick it up
   automatically.

## Updating the social preview

`assets/og-image.jpg` is 1200×630, built with `make_og.py` in the handoff folder from the official
transparent logo + collaged covers. Keep the logo, tagline and covers in sync
whenever the label name or roster changes, and leave the image at
`https://mirgadia-bot.github.io/enosentra-station/assets/og-image.jpg`.

## Deploy

Push to `main` on `mirgadia-bot/enosentra-station`; GitHub Pages serves the repository root.
Keep `.nojekyll` in place.
