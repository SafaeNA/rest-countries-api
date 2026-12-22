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
        // Convert the response to JSON
        const data = await response.json();
        // Access the countries array
        const countries = data.data.objects;
        // Create and return a new array
        return countries.map((country) => {
            // Basic country information
            const name = country.names.common;
            const population = country.population;
            const region = country.region;
            const capital = country.capitals?.[0]?.name || "N/A";
            const flag = country.flag?.url_png || "";
            // Additional country details
            const code = country.codes?.alpha_3 || "";
            const subregion = country.subregion || "N/A";
            const area = country.area ?? 0;
            // Retrieve currency names
            const currencies = Object.values(country.currencies || {})
                .map((currency) => currency.name)
                .filter(Boolean);
            // Retrieve language names
            const languages = Object.values(country.languages || {})
                .map((language) => typeof language === "string" ? language : language.name)
                .filter(Boolean);
            // Retrieve border country codes
            const borders = country.borders || [];
            // Return country information
            return {
                name: name,
                population: population,
                region: region,
                capital: capital,
                flag: flag,
                code: code,
                subregion: subregion,
                area: area,
                currencies: currencies,
                languages: languages,
                borders: borders,
            };
        });
    }
    catch (error) {
        throw error;
    }
}
//# sourceMappingURL=countryApiService.js.map