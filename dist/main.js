import { fetchCountries } from "./services/countryApiService.js";
import { perScholas } from "./models/customCountry.js";
import * as countriesFilter from "./utils/search-and-filter.js";
import * as DOM from "./DOM.js";
async function main() {
    console.log("Hello are you doing things? before try");
    try {
        // 1. Fetch countries from the API
        console.log("Hello are you doing things?");
        console.log("$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$");
        const countries = await fetchCountries();
        console.log("@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@");
        console.log("API returned data ");
        // 2. Add our fictional country to the beginning of the array
        countries.unshift(perScholas);
        // 3. Verify all retrieved countries
        console.log("All countries from main:", countries);
        // Display countries on the UI
        DOM.displayCountries(countries);
        // Initialize event listeners
        DOM.initializeEventListeners(countries);
        //print all the unique regions
        console.log("Available regions:", [
            ...new Set(countries.map((country) => country.region)),
        ]);
        // // 4. Test search functionality
        // const searchResults = countriesFilter.searchCountryByName(countries, "mor");
        // console.log("Search results from main:", searchResults);
        // // 5. Test filter functionality
        // const filteredCountries = countriesFilter.filterCountriesByRegion(
        //   countries,
        //   "Africa",
        // );
        // console.log("Filtered countries from main:", filteredCountries);
        // // 6. Test search and filter together
        // const combinedResults = countriesFilter.filterCountriesByRegion(
        //   searchResults,
        //   "Africa",
        // );
        // console.log("Combined results from main:", combinedResults);
    }
    catch (error) {
        // Handle errors during application initialization
        console.error("Failed to initialize application:", error);
    }
}
// Start the application
main();
//# sourceMappingURL=main.js.map