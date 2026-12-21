# enosentra — Listening Station

**Live:** https://mirgadia-bot.github.io/enosentra-station/

One clean place to listen to all released **enosentra** tracks with playable Spotify and YouTube embeds.

- Spotify Artist: https://open.spotify.com/artist/4MKgRTEYrfeQdI6h3dPcb3
- YouTube Channel: https://www.youtube.com/@enosentra-music

## Features

- Featured player dock with a Spotify / YouTube toggle for every track
- Genre & mood filter chips (All, Spotify, Chill / Indie, Folk / Ballad, Pop / Electronic, Jazz / Hip-Hop, Holiday)
- Responsive track grid with cover art and source badges
- Share-link copy button (deep-links the selected track via `#track-id`)
- Open Graph / Twitter preview image for KakaoTalk and other messengers
- Pure static HTML/CSS/JS — no backend, no build step

## Structure

```
index.html        page markup + meta tags
styles.css        dark "midnight listening station" theme
app.js            public catalog data, filters, dock player, share
assets/covers/    640×640 cover art (22 tracks)
assets/og-image.jpg   1200×630 social preview
assets/favicon.svg · assets/apple-touch-icon.png
```

## Updating the catalog

Add or edit a track in the `TRACKS` array at the top of `app.js` (title, official Spotify track ID, YouTube video ID, cover path, tag, short descriptor, release date) and drop its 640×640 cover into `assets/covers/`.
