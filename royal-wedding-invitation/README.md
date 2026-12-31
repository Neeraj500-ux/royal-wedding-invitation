# Aanya & Vihaan

A responsive wedding invitation built with React and Vite. The satin bow opens by click, tap, keyboard or a downward drag. Guests can also skip with Escape, open the letter, download the wedding date as an iCalendar file, swipe through the celebrations and replay the opening from the menu.

## Local preview

Run these commands from the directory containing package.json with Node.js 18, 20, or 22 and later.

```sh
npm ci
npm run dev
```

Run `npm run build` to refresh the deployable `dist` directory. Serve that directory with a web server or use `npm run preview`. Vite uses a relative base so it can also run below a domain subdirectory.

## Personalizing the invitation

- Edit names, family details, message, wedding date and events in [weddingDetails.js](src/data/weddingDetails.js). Keep `date` in YYYY-MM-DD format and update `dateText` to match. The month grid and all-day calendar file use `date`. Update the title and description in [index.html](index.html) for sharing.
- The couple and venues shown are illustrative. Replace the landscape and portrait images together to keep the focal point on each device. See the [artwork notes](docs/artwork.md) for the original compositions.
- Background music starts on page load when the browser allows it and loops at reduced volume. If the browser blocks autoplay, the invitation retries on the next tap, click, or keypress. Before publishing, confirm permission to share the recording, replace `public/audio/music.mp3` with cleared audio, or set `music` to an empty string and remove the clip from the public directory.
- Share a direct link ending in `#home`, `#invitation`, `#date` or `#events` to skip the opening.
- Cormorant Garamond, Pinyon Script, Tiro Devanagari Hindi and DM Sans are self-hosted through Fontsource. The presentation follows the device's reduced-motion preference.
