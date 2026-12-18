import type { CountryData } from "../models/Country.js";

export function searchCountryByName(
  countries: CountryData[],
  searchTerm: string,
): CountryData[] {
  // Filter countries based on the user's search input
  return countries.filter((country) =>
    country.name.toLowerCase().includes(searchTerm.toLowerCase().trim()),
  );
}

//====================================

export function filterCountriesByRegion(
  countries: CountryData[],
  selectedRegion: string,
): CountryData[] {
  // If no region is selected, return all countries
  if (selectedRegion === "") {
    return countries;
  }
  // Filter countries based on the selected region
  return countries.filter((country) =>
    country.region.toLowerCase().includes(selectedRegion.toLowerCase().trim()),
  );
}
