# Cloudly

A clean, responsive weather app. Search any city to see the current weather and a 5-day forecast, built with vanilla HTML, CSS and JavaScript.


**Live demo:** _add your link here_

## Features

- Search weather by city name
- Current conditions: temperature, description, "feels like", humidity and wind speed
- 5-day forecast with one card per day (weekday, icon and temperature)
- Loading spinner while data is being fetched
- Friendly error messages for unknown cities and connection problems
- Remembers your last search with `localStorage`, so the weather is still there when you come back
- Glassmorphism design with entrance animations
- Responsive layout for phone and desktop

## Tech stack

- HTML5
- CSS3 (flexbox, grid, keyframe animations, `backdrop-filter`)
- JavaScript (ES6+, `async/await`, `fetch`)
- [OpenWeatherMap API](https://openweathermap.org/api): `weather` and `forecast` endpoints

## How it works

1. The user types a city and clicks **Search**.
2. The app calls two endpoints: `/weather` for the current conditions and `/forecast` for the next 5 days.
3. The forecast endpoint returns data every 3 hours (about 40 entries), so the app keeps only the **12:00** entry of each day to build one card per day.
4. The result is rendered on the page and saved in `localStorage`.
5. On the next visit, the saved result is shown automatically.

## Getting started

1. Clone the repository:

   ```bash
   git clone https://github.com/your-username/cloudly.git
   cd cloudly
   ```

2. Get a free API key at [openweathermap.org](https://openweathermap.org/api). New keys can take a few minutes to activate.

3. Open `script.js` and replace the key in both request URLs with your own:

   ```js
   const API_KEY = "YOUR_API_KEY";
   ```

4. Open `index.html` in your browser, or use an extension like Live Server in VS Code.

> **Security note:** this is a front-end only project, so the API key is visible to anyone who opens the browser dev tools. Never commit a key you cannot afford to lose, and use the free tier only.

## Project structure

```
cloudly/
├── index.html
├── style.css
└── script.js
```

## What I learned

- Consuming a REST API with `fetch` and `async/await`
- Working with nested JSON and filtering arrays of data
- Handling errors with `try/catch` and checking API response codes
- Persisting data with `localStorage`
- Building a responsive layout and CSS animations without a framework

## Future improvements

- Search by the user's current location (Geolocation API)
- Toggle between Celsius and Fahrenheit
- Hourly forecast view
- Move the API call to a small backend so the key is not exposed

## Author

**Faizal Jamal** · [GitHub](https://github.com/FaizalJM)