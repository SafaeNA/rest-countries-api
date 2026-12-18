//API request using async/await and Promises.
//This is a function to fetch country data and handle errors using try/catch.
import * as handleError from "../utils/errorHandler.js";
import * as country from "../models/Country.js";
const url = "https://api.restcountries.com/countries/v5?limit=100";
const apiToken = "rc_live_e03e90d3742d41f4ae428dc9e8ea572a";
export async function fetchCountries() {
    try {
        // Send the API request and handle network failures
        const response = await fetch(url, {
            method: "GET",
            headers: {
                Authorization: `Bearer ${apiToken}`,
                Accept: "application/json",
            },
        }).catch(() => {
            throw new handleError.NetworkError("Unable to connect to the server. Please check your internet connection.");
        });
        // Check if the API response is successful
        if (!response.ok) {
            throw new handleError.APIError(`API request failed. Status code: ${response.status}`);
        }
        // Wait for the response to be converted to JSON
        const data = await response.json();
        // Access the countries array
        const countries = data.data.objects;
        // // Create and return a new array
        return countries.map((country) => {
            const name = country.names.common;
            const population = country.population;
            const region = country.region;
            const capital = country.capitals?.[0]?.name;
            const flag = country.flag.url_png;
            console.log("****************************************");
            console.log("Country name: ", name);
            console.log("population: ", population);
            console.log("region: ", region);
            console.log("capital: ", capital);
            console.log("flag: ", flag);
            console.log("****************************************");
            return {
                name: name,
                population: population,
                region: region,
                capital: capital,
                flag: flag,
            };
        });
    }
    catch (error) {
        throw error;
    }
}
//fetchCountries()
//# sourceMappingURL=countryApiService.js.map