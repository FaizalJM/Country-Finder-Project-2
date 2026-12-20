# 🌍 Country Finder

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/Status-Study%20Project-blue" alt="Status">
</p>

<p align="center">
  A simple and responsive application to explore information about countries around the world.
</p>

---

## 📖 About the Project

**Country Finder** is my second front-end study project, developed as part of my journey towards becoming a Full Stack Developer.

The idea came from a personal curiosity: I often wondered how many people lived in different countries and what their capitals were.

I decided to turn that curiosity into a practical project where users can search for a country and discover useful information about it.

The main goal was also to practise JavaScript and learn how to work with real data from a REST API.

## 📸 Preview

![Country Finder Screenshot](screenshot/country-finder.png)

## 🔗 Live Demo

[Explore Country Finder](https://faizaljm.github.io/Country-Finder-Project-2/)

## ✨ Features

- Search for countries by name.
- Display country flags and names.
- View capital cities and population.
- Display continent, language and currency.
- Format population numbers for better readability.
- Loading spinner while fetching data.
- Error messages for unsuccessful searches and connection problems.
- Remember the last searched country using Local Storage.
- Responsive interface for mobile and desktop.
- Dark navy and coral visual design.

## 🛠️ Technologies

| Technology | Purpose |
|---|---|
| HTML5 | Page structure |
| CSS3 | Styling, Flexbox, Grid and animations |
| JavaScript ES6+ | Application logic and DOM manipulation |
| Fetch API | Fetching external data |
| REST API | Country information |
| Local Storage | Saving the last search |

**API:** [countries.dev](https://countries.dev)

## ⚙️ How It Works

1. The user enters a country name.
2. JavaScript captures the input.
3. The application sends a request to the REST API using `fetch()`.
4. A loading spinner appears while waiting for the response.
5. The returned JSON data is processed.
6. The country information is dynamically displayed on the page.
7. The result is saved in `localStorage` for future visits.

### API Endpoint

```text
https://countries.dev/name/{country-name}
```

### Information Retrieved

| API Data | Displayed Information |
|---|---|
| `flags.png` | Country flag |
| `name` | Country name |
| `capital` | Capital city |
| `population` | Population |
| `region` | Continent |
| `languages[0].name` | Language |
| `currencies[0].name` | Currency |

## 🧩 Challenges & Solutions

During development, I faced some challenges that helped me improve my debugging and problem-solving skills.

| Challenge | Solution |
|---|---|
| Finding a suitable country API | Switched to countries.dev |
| Incorrect endpoint returning HTML | Identified and used the correct JSON endpoint |
| API returning an array instead of an object | Accessed the first result using `data[0]` |
| Accessing nested languages and currencies | Used array indexing |
| Repeated rendering code | Created a reusable function |
| Losing the previous result after refreshing | Implemented Local Storage |

## 🚀 Getting Started

### 1. Clone the repository

```bash
https://github.com/FaizalJM/Country-Finder-Project-2
```

### 2. Enter the project folder

```bash
cd country-finder
```

### 3. Run the application

Open `index.html` in your browser.

You can also use Live Server in Visual Studio Code.

**Requirements:**
- A modern web browser.
- Internet connection to retrieve country information.

No additional dependencies or API keys are required.

## 📁 Project Structure

country-finder/
│
├── index.html
├── style.css
├── script.js
│
├── screenshot/
│   └── country-finder.png
│
└── README.md

## 📚 What I Learned

Through this project, I practised and improved my understanding of:

- Consuming REST APIs with `fetch()`.
- Working with asynchronous JavaScript using `async/await`.
- Reading and navigating nested JSON data.
- Handling errors using `try/catch` and `response.ok`.
- Manipulating the DOM dynamically.
- Saving information using `localStorage`.
- Debugging API requests and endpoint problems.
- Creating reusable JavaScript functions.
- Building responsive interfaces with CSS.

## ⚠️ Known Limitations

- Only the first matching country is displayed.
- Only the first language and currency are shown.
- Search requires a reasonably complete country name.
- No autocomplete suggestions yet.

## 🔮 Future Improvements

- [ ] Add autocomplete search suggestions.
- [ ] Display all available languages and currencies.
- [ ] Support multiple search results.
- [ ] Add more country information, such as area and time zones.
- [ ] Improve search flexibility.
- [ ] Create a detailed country information view.

## 👨‍💻 Author

**Faizal Jamal**

Aspiring Full Stack Developer, learning by building practical projects and continuously improving my programming skills.

- GitHub: [@FaizalJM](https://github.com/FaizalJM)

---

<p align="center">
  Built with HTML, CSS and JavaScript.
</p>
