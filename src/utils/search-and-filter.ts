
import type { CountryData } from "../models/Country.js";

export function searchCountryByName( countries: CountryData[],searchTerm: string,): CountryData[] {
  // Filter countries based on the user's search input
  return countries.filter((country) =>
    country.name.toLowerCase().includes(searchTerm.toLowerCase().trim()),
  );
}

//====================================
function filterByRegion() {}
