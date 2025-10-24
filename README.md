# Simple Weather — Frontend-only

A small, single-page weather app built with plain HTML, CSS and JavaScript.

Features
- Search current weather by city
- Use browser geolocation to get local weather
- Displays temperature (°C), description, humidity, wind and icon
- Stores your OpenWeatherMap API key in localStorage (so no backend required)

Quick start
1. Get an OpenWeatherMap API key: https://home.openweathermap.org/users/sign_up (free tier available).
2. Open `index.html` in your browser OR serve the folder with a simple HTTP server (recommended):

```bash
# Python 3 (from the project folder)
python3 -m http.server 8000
# then open http://localhost:8000
```

3. Paste your API key into the "OpenWeather API key" input and click Save.
4. Search a city or click "Use my location".

Notes & troubleshooting
- Browsers sometimes restrict location and cross-origin requests when opening `index.html` directly via `file://`. If you see network/permission errors, run the simple HTTP server above.
- Your API key is stored locally in your browser's `localStorage`. Do not paste a key you don't trust.
- This is a minimal front-end demo. For production use, proxy requests through a backend to keep secrets safe and avoid exposing API keys.

Next steps / ideas
- Add a forecast view (5-day)
- Toggle between Celsius and Fahrenheit
- Cache last result and provide offline fallback
- Add typeahead/autocomplete for city names (use a geocoding API)

License
MIT — free to use and modify.
