import type { CountryData } from "./models/Country.js";
import * as countriesFilter from "./utils/search-and-filter.js";

// ========================================
// 1. SELECT DOM ELEMENTS
// ========================================

const countryContainer = document.getElementById(
  "countryContainer",
) as HTMLDivElement;

const searchInput = document.getElementById(
  "searchInput",
) as HTMLInputElement;

const regionFilter = document.getElementById(
  "regionFilter",
) as HTMLSelectElement;

const homeView = document.getElementById(
  "homeView",
) as HTMLElement;

const detailsView = document.getElementById(
  "detailsView",
) as HTMLElement;

const countryDetails = document.getElementById(
  "countryDetails",
) as HTMLDivElement;

const borderCountries = document.getElementById(
  "borderCountries",
) as HTMLDivElement;

const backButton = document.getElementById(
  "backButton",
) as HTMLButtonElement;

// Store all countries for border country navigation
let allCountries: CountryData[] = [];

// ========================================
// 2. DISPLAY COUNTRIES
// ========================================

export function displayCountries(countries: CountryData[]): void {
  countryContainer.innerHTML = "";

  if (countries.length === 0) {
    countryContainer.textContent = "No countries found.";
    return;
  }

  countries.forEach((country) => {
    // Create the country card
    const card = document.createElement("div");
    card.classList.add("country-card");

    // Create the country flag
    const flag = document.createElement("img");

    flag.src = country.flag || "./assets/undefined_flag.png";
    flag.alt = `${country.name} flag`;

    // Create the information container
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

    // Add country information to the card
    info.append(name, population, region, capital);
    card.append(flag, info);

    // Display country details when clicked
    card.addEventListener("click", () => {
      displayCountryDetails(country);
    });

    // Add the card to the main container
    countryContainer.appendChild(card);
  });
}

// ========================================
// 3. DISPLAY COUNTRY DETAILS
// ========================================
// ========================================
// 3. DISPLAY COUNTRY DETAILS
// ========================================

function displayCountryDetails(country: CountryData): void {
  // Hide homepage and display details view
  homeView.hidden = true;
  detailsView.hidden = false;

  // Clear previously displayed details
  countryDetails.innerHTML = "";
  borderCountries.innerHTML = "";

  // Create the country flag
  const flag = document.createElement("img");
  flag.src = country.flag || "./assets/undefined_flag.png";
  flag.alt = `${country.name} flag`;

  // Create the information container
  const info = document.createElement("div");
  info.classList.add("details-info");

  // Create the country name
  const name = document.createElement("h1");
  name.textContent = country.name;

  // Create the population
  const population = document.createElement("p");
  population.textContent =
    `Population: ${country.population.toLocaleString()}`;

  // Create the region
  const region = document.createElement("p");
  region.textContent = `Region: ${country.region}`;

  // Create the subregion
  const subregion = document.createElement("p");
  subregion.textContent = `Subregion: ${country.subregion}`;

  // Create the capital
  const capital = document.createElement("p");
  capital.textContent = `Capital: ${country.capital}`;

  // Create the area
  const area = document.createElement("p");
  area.textContent = `Area: ${country.area.toLocaleString()} km²`;

  // Create the currencies
  const currencies = document.createElement("p");
  currencies.textContent =
    `Currencies: ${country.currencies.join(", ") || "N/A"}`;

  // Create the languages
  const languages = document.createElement("p");
  languages.textContent =
    `Languages: ${country.languages.join(", ") || "N/A"}`;

  // Add all country information
  info.append(
    name,
    population,
    region,
    subregion,
    capital,
    area,
    currencies,
    languages,
  );

  // Add flag and information to the details container
  countryDetails.append(flag, info);

  // ========================================
  // DISPLAY CLICKABLE BORDER COUNTRIES
  // ========================================

  if (country.borders.length === 0) {
    borderCountries.textContent = "No border countries.";
  } else {
    country.borders.forEach((borderCode) => {
      // Find the matching country
      const borderCountry = allCountries.find(
        (item) => item.code === borderCode,
      );

      // Create a border country button
      const button = document.createElement("button");
      button.classList.add("border-button");

      button.textContent = borderCountry?.name || borderCode;

      // Display the border country's details when clicked
      if (borderCountry) {
        button.addEventListener("click", () => {
          displayCountryDetails(borderCountry);
        });
      } else {
        button.disabled = true;
      }

      borderCountries.appendChild(button);
    });
  }

  // Scroll to the top
  window.scrollTo(0, 0);
}

// ========================================
// 4. HANDLE USER INTERACTIONS
// ========================================

export function initializeEventListeners(
  countries: CountryData[],
): void {

  // Save the complete countries array
  allCountries = countries;

  function updateCountries(): void {
    // Get search input
    const searchTerm = searchInput.value;

    // Get selected region
    const selectedRegion = regionFilter.value;

    // Search countries by name
    const searchResults = countriesFilter.searchCountryByName(
      countries,
      searchTerm,
    );

    // Filter search results by region
    const filteredResults = countriesFilter.filterCountriesByRegion(
      searchResults,
      selectedRegion,
    );

    // Update the UI
    displayCountries(filteredResults);
  }

  // Search event listener
  searchInput.addEventListener("input", updateCountries);

  // Region filter event listener
  regionFilter.addEventListener("change", updateCountries);

  // ========================================
  // BACK BUTTON
  // ========================================

  backButton.addEventListener("click", () => {
    detailsView.hidden = true;
    homeView.hidden = false;
  });

  // ========================================
  // COLOR THEME
  // ========================================

  const themeSelect = document.getElementById(
    "themeSelect",
  ) as HTMLSelectElement;

  themeSelect.addEventListener("change", () => {
    const selectedTheme = themeSelect.value;

    document.body.setAttribute("data-theme", selectedTheme);
  });
}