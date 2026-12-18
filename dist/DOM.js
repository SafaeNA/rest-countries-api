import * as countriesFilter from "./utils/search-and-filter.js";
// ========================================
// 1. SELECT DOM ELEMENTS
// ========================================
const countryContainer = document.getElementById("countryContainer");
const searchInput = document.getElementById("searchInput");
const regionFilter = document.getElementById("regionFilter");
// ========================================
// 2. DISPLAY COUNTRIES
// ========================================
export function displayCountries(countries) {
    // Clear previously displayed countries
    countryContainer.innerHTML = "";
    // Display a message if no countries are found
    if (countries.length === 0) {
        countryContainer.textContent = "No countries found.";
        return;
    }
    // Loop through the countries array
    countries.forEach((country) => {
        // Create a div for each country
        const card = document.createElement("div");
        // Assign a CSS class to the card
        card.classList.add("country-card");
        // Create the country flag
        const flag = document.createElement("img");
        // Display a default image if the flag is empty
        if (country.flag === "") {
            flag.src = "./assets/undefined_flag.png";
        }
        else {
            flag.src = country.flag;
        }
        flag.alt = `${country.name} flag`;
        // Create the country information container
        const info = document.createElement("div");
        info.classList.add("country-info");
        // Create the country name
        const name = document.createElement("h2");
        name.textContent = country.name;
        // Create the population
        const population = document.createElement("p");
        population.textContent = `Population: ${country.population.toLocaleString()}`;
        // Create the region
        const region = document.createElement("p");
        region.textContent = `Region: ${country.region}`;
        // Create the capital
        const capital = document.createElement("p");
        capital.textContent = `Capital: ${country.capital}`;
        // Add country information to the info container
        info.append(name, population, region, capital);
        // Add the flag and information to the card
        card.append(flag, info);
        // Add the card to the main container
        countryContainer.appendChild(card);
    });
}
// ========================================
// 3. HANDLE USER INTERACTIONS
// ========================================
export function initializeEventListeners(countries) {
    function updateCountries() {
        // Get the value entered by the user
        const searchTerm = searchInput.value;
        // Get the selected region
        const selectedRegion = regionFilter.value;
        console.log("selectedRegion:", selectedRegion);
        // Search countries by name
        const searchResults = countriesFilter.searchCountryByName(countries, searchTerm);
        // Filter search results by region
        const filteredResults = countriesFilter.filterCountriesByRegion(searchResults, selectedRegion);
        // Update the UI with matching countries
        displayCountries(filteredResults);
    }
    // Trigger search whenever the user types
    searchInput.addEventListener("input", updateCountries);
    // Trigger filtering whenever the user selects a region
    regionFilter.addEventListener("change", updateCountries);
    // ========================================
    //  Color theme
    // ========================================
    // Select the theme dropdown
    const themeSelect = document.getElementById("themeSelect");
    // Listen for theme changes
    themeSelect.addEventListener("change", () => {
        // Get the selected theme
        const selectedTheme = themeSelect.value;
        // Update the body's data-theme attribute
        document.body.setAttribute("data-theme", selectedTheme);
    });
}
//# sourceMappingURL=DOM.js.map