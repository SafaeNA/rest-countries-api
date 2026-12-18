export function searchCountryByName(countries, searchTerm) {
    // Filter countries based on the user's search input
    return countries.filter((country) => country.name.toLowerCase().includes(searchTerm.toLowerCase().trim()));
}
//====================================
export function filterCountriesByRegion(countries, selectedRegion) {
    // If no region is selected, return all countries
    if (selectedRegion === "") {
        return countries;
    }
    // Filter countries based on the selected region
    return countries.filter((country) => country.region.toLowerCase().includes(selectedRegion.toLowerCase().trim()));
}
//# sourceMappingURL=search-and-filter.js.map