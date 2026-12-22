export interface CountryData {
  name : string;
  population: number;
  region: string;
  capital: string;
  flag: string;


    // Additional properties for the country details page
    code: string;
    subregion: string;
    area: number| string;
    currencies: string[];
    languages: string[];
    borders: string[];
}
