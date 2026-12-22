import { fetchCountries } from "./services/countryApiService.js";
import { perScholas } from "./models/customCountry.js";
import * as DOM from "./DOM.js";
async function main() {
    console.log("Hello are you doing things? before try");
    try {
        // Fetch countries from the API
        console.log("before fetching country data: $$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$");
        const countries = await fetchCountries();
        console.log("country data is fetched @@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@");
        // Add our fictional country to the beginning of the array
        countries.push(perScholas);
        // Verify all retrieved countries
        console.log("All countries from main:", countries);
        // Display countries on the UI
        DOM.displayCountries(countries);
        // Initialize event listeners
        DOM.initializeEventListeners(countries);
        // Print all the unique regions
        console.log("Available regions:", [
            ...new Set(countries.map((country) => country.region)),
        ]);
    }
    catch (error) {
        // Handle errors during application initialization
        console.error("Failed to initialize application:", error);
    }
}
// Start the application
main();
//# sourceMappingURL=main.js.map