
# 🌍 REST Countries Explorer – Multi-Theme Edition

## 📖 Project Overview

This project is part of my cumulative assessment for the AI-Native Software Engineering program at Per Scholas.

I chose the REST Countries API with Color Theme Switcher challenge from Frontend Mentor. The goal of this project is to build an interactive and responsive web application that allows users to explore countries around the world using real-time data retrieved from the REST Countries API.

In addition to the original project requirements, I added custom themes and creative features to make the application more engaging and personalized.

## 🔗 Project Links

- GitHub Repository: <https://github.com/SafaeNA/rest-countries-api.git>
- Live Demo: <https://safaena.github.io/rest-countries-api/>
- Frontend Mentor: <https://www.frontendmentor.io/>
- REST Countries API: <https://api.restcountries.com/countries/v5>

## ✨ Features

### Core Features

- Fetch and display country data dynamically from the REST Countries API.
- Search for countries by name.
- Filter countries by geographical region.
- Display country flags, population, region, and capital.
- View additional country information on a details page.
- Navigate between neighboring countries using border country links.
- Responsive layout for desktop, tablet, and mobile devices.
- Interactive hover and focus states.
- API and network error handling.

### 🎨 Custom Color Themes

Beyond the original light and dark mode requirements, I implemented four different themes:

| Theme | Description |
|-------|-------------|
| ☀️ Light Mode | A clean and bright interface. |
| 🌙 Dark Mode | A darker interface for comfortable browsing. |
| ❄️ Holiday Mode | A festive theme celebrating the holiday season. |
| 🚀 Per Scholas Mode | A personalized theme celebrating our cohort and engineering journey. |

### 💙 Creative Features

To make the project more personal and fun, I added a fictional country called **PerScholas** to the country collection.

Its fictional neighboring countries include:

- 😴 Sleep Deprivation Island
- 🐛 Bugistan
- 💻 Debugland

I also included a motivational banner in the Per Scholas theme:

> We came. We coded. We debugged. We survived!
> Be proud of how far we've come, 2026-rtt-50 Engineers! 💙

## 🛠️ Technologies Used

- HTML5
- CSS3
- TypeScript
- REST Countries API
- Fetch API
- Async/Await
- DOM Manipulation
- Git and GitHub
- GitHub Pages
- Visual Studio Code

## 📂 Project Structure

```text
rest-countries-project/
│
├── index.html
├── style.css
├── src/
│   ├── models/
│   │   └── Country.ts
│   ├── services/
│   │   └── countryApiService.ts
│   ├── utils/
│   │   ├── search-and-filter.ts
│   │   └── errorHandler.ts
│   ├── DOM.ts
│   └── main.ts
│
├── dist/
├── tsconfig.json
├── README.md
└── REFLECTION.md
```

## 🧩 Application Architecture

The application follows a modular approach by separating responsibilities into different files.

- **Country Model:** Defines the structure of country data using TypeScript interfaces.
- **API Service:** Handles HTTP requests and retrieves country data.
- **Search and Filter:** Implements country search and region filtering.
- **DOM:** Handles user interactions and dynamically updates the interface.
- **Error Handler:** Manages API and network errors.
- **Main:** Serves as the application's entry point.

This structure improves code readability, maintainability, and reusability.

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone <repository-url>
```

### 2. Navigate to the project directory

```bash
cd <project-folder>
```

### 3. Install TypeScript

```bash
npm install
```

If TypeScript is not included in the project dependencies:

```bash
npm install --save-dev typescript
```

### 4. Compile TypeScript

```bash
npx tsc
```

### 5. Run the application

Open `index.html` using the Live Server extension in Visual Studio Code.

If API authentication is required, configure your API credentials before running the application. Do not commit private API keys to GitHub.

## ♿ Accessibility and Responsive Design

The application is designed with usability and accessibility in mind.

Areas of focus include:

- Responsive layouts across different screen sizes.
- Readable typography.
- Clear navigation.
- Hover and focus states.
- Alternative text for country flag images.
- Color contrast across different themes.

## 🚧 Challenges and Solutions

### 1. GitHub Pages Deployment

One of my biggest challenges was deploying the TypeScript application to GitHub Pages.

The application worked locally but encountered issues in the deployed environment. I learned that browsers require compiled JavaScript rather than TypeScript files and that the compiled files must be available in the deployed project.

This experience helped me better understand the differences between local development and production environments.

### 2. API Limitations

I wanted to add a fictional PerScholas country to the application. However, the API did not support creating new country records through a POST request.

To overcome this limitation, I created a custom country object and added it to the local country array using the `push()` method.

This allowed me to implement my creative feature without modifying the external API.

### 3. Theme Management

Managing multiple themes required careful organization of CSS styles and DOM interactions to ensure that theme-specific elements were displayed only when the corresponding theme was selected.

## 📚 What I Learned

Throughout this project, I strengthened my understanding of:

- TypeScript interfaces and type safety.
- Asynchronous programming using async/await.
- REST API integration.
- JSON data manipulation.
- DOM manipulation and event handling.
- Search and filtering using array methods.
- Error handling.
- Separation of concerns.
- Responsive web design.
- GitHub Pages deployment.
- Debugging and collaborative problem-solving.

## 🔮 Future Improvements

- Improve API credential management.
- Automate the build and deployment process using GitHub Actions.
- **Filter by Language:** Allow users to discover countries that share the same language, regardless of their geographical region.
- **Cultural Highlights:** Display what each country is best known for, such as traditional food, famous landmarks, cultural traditions, and historical achievements.
- **Music Integration:** Allow users to listen to popular or traditional music from each country when exploring its details.
- **Fun Facts:** Display interesting and surprising facts about each country to make the experience more educational and engaging.

## 📝 Reflection

My development process, challenges, solutions, and lessons learned are documented in the [Reflection Document](./REFLECTION.md).

## 🙏 Acknowledgments

- Frontend Mentor for providing the original challenge.
- REST Countries API for providing country data.
- Paul and Bryan, my Per Scholas instructors, for their guidance and continuous support.
- My fellow 2026-rtt-50 engineers for their collaboration, encouragement, and late-night debugging sessions.

## 👩‍💻 Author

**Safae Azzouzi**

Software Test Automation Engineer | AI-Native Software Engineering Learner

---

🚀 We came. We coded. We debugged. We survived!
