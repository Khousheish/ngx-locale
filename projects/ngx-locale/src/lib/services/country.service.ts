import { Injectable } from '@angular/core';
import { Country } from '../models';
import countriesData from '../data/countries.json';

@Injectable({
  providedIn: 'root',
})
export class CountryService {
  private countries: Country[] = countriesData;

  getAllCountries(): Country[] {
    return [...this.countries];
  }

  getCountryByCode(code: string): Country | undefined {
    return this.countries.find((c) => c.code === code);
  }

  getCountriesByContinent(continent: string): Country[] {
    return this.countries.filter((c) => c.continent === continent);
  }

  searchCountries(query: string): Country[] {
    const lowerQuery = query.toLowerCase();
    return this.countries.filter(
      (c) =>
        c.name.toLowerCase().includes(lowerQuery) ||
        c.code.toLowerCase().includes(lowerQuery)
    );
  }
}
