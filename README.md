# Ahmedabad weather dashboard

A React and Vite dashboard that shows Ahmedabad's live weather from the [Open-Meteo](https://open-meteo.com/) API: temperature, feels-like temperature, humidity, wind speed, precipitation and conditions, with weather icons and a responsive glassmorphism UI.

For a step-by-step explanation of how it works (in Hinglish), see **[GUIDE.md](GUIDE.md)**.

## Run locally

```sh
npm install
npm run dev
```

On Windows PowerShell, use `npm.cmd` if script execution is disabled.

## Build

```sh
npm run build
npm run preview
```

## How it works

- `src/api/openMeteo.js` builds the request URL, fetches it with a 12-second timeout, and checks that every field the UI reads is present.
- `src/hooks/useWeather.js` fetches on page load and on **Refresh**, and tracks the loading, success and error states. It cancels stale requests with `AbortController`.
- `src/App.jsx` shows a loading skeleton, an error card with **Try again**, or the dashboard. If a refresh fails, the last readings stay on screen and a message explains what happened.

The four cards change to two columns on tablets, and the hero card stacks vertically on phones. The app supports keyboard focus and the reduced-motion setting.
