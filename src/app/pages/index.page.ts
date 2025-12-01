import { Component, OnInit, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  CountryService,
  CurrencyService,
  TimezoneService,
  CountryListComponent,
  CurrencyListComponent,
  TimezoneListComponent,
  Country,
  Currency,
  Timezone,
} from 'ngx-locale';

@Component({
  selector: 'app-home',
  imports: [
    CommonModule,
    FormsModule,
    CountryListComponent,
    CurrencyListComponent,
    TimezoneListComponent,
  ],
  template: `
    <div class="demo-container">
      <header class="demo-header">
        <h1>🌍 @ngx-locale Library Demo</h1>
        <p>
          Angular library for timezones, currencies, countries, flags, and
          telephone codes
        </p>
      </header>

      <div class="demo-content">
        <!-- Countries Section -->
        <section class="demo-section">
          <div class="section-header">
            <h2>🌎 Countries</h2>
            <input
              type="text"
              [(ngModel)]="countrySearch"
              (input)="filterCountries()"
              placeholder="Search countries..."
              class="search-input"
            />
          </div>
          <div class="selected-info" *ngIf="selectedCountry()">
            <h3>Selected Country:</h3>
            <p>
              <strong
                >{{ selectedCountry()?.flag }}
                {{ selectedCountry()?.name }}</strong
              >
              ({{ selectedCountry()?.code }})
            </p>
            <p>Dial Code: {{ selectedCountry()?.dialCode }}</p>
            <p>Currency: {{ selectedCountry()?.currency }}</p>
            <p>Timezone: {{ selectedCountry()?.timezone }}</p>
            <p>Continent: {{ selectedCountry()?.continent }}</p>
          </div>
          <lib-country-list
            [countries]="filteredCountries()"
            (countrySelected)="onCountrySelected($event)"
          ></lib-country-list>
        </section>

        <!-- Currencies Section -->
        <section class="demo-section">
          <div class="section-header">
            <h2>💱 Currencies</h2>
            <input
              type="text"
              [(ngModel)]="currencySearch"
              (input)="filterCurrencies()"
              placeholder="Search currencies..."
              class="search-input"
            />
          </div>
          <div class="selected-info" *ngIf="selectedCurrency()">
            <h3>Selected Currency:</h3>
            <p>
              <strong
                >{{ selectedCurrency()?.symbol }}
                {{ selectedCurrency()?.name }}</strong
              >
              ({{ selectedCurrency()?.code }})
            </p>
            <p>
              Example: {{ formatAmount(1000, selectedCurrency()?.code || '') }}
            </p>
          </div>
          <lib-currency-list
            [currencies]="filteredCurrencies()"
            (currencySelected)="onCurrencySelected($event)"
          ></lib-currency-list>
        </section>

        <!-- Timezones Section -->
        <section class="demo-section">
          <div class="section-header">
            <h2>🕐 Timezones</h2>
            <input
              type="text"
              [(ngModel)]="timezoneSearch"
              (input)="filterTimezones()"
              placeholder="Search timezones..."
              class="search-input"
            />
          </div>
          <div class="selected-info" *ngIf="selectedTimezone()">
            <h3>Selected Timezone:</h3>
            <p>
              <strong>{{ selectedTimezone()?.name }}</strong>
            </p>
            <p>Offset: {{ selectedTimezone()?.offset }}</p>
            <p>Abbreviation: {{ selectedTimezone()?.abbreviation }}</p>
            <p>
              Current Time: {{ getCurrentTime(selectedTimezone()?.name || '') }}
            </p>
          </div>
          <lib-timezone-list
            [timezones]="filteredTimezones()"
            (timezoneSelected)="onTimezoneSelected($event)"
          ></lib-timezone-list>
        </section>
      </div>
    </div>
  `,
  styles: [
    `
      :host {
        display: block;
        background: #1a1a2e;
        min-height: 100vh;
      }
      .demo-container {
        max-width: 1400px;
        margin: 0 auto;
        padding: 2rem;
      }
      .demo-header {
        text-align: center;
        margin-bottom: 3rem;
        padding: 2rem;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        border-radius: 12px;
        box-shadow: 0 8px 32px rgba(102, 126, 234, 0.4);
      }
      .demo-header h1 {
        margin: 0 0 0.5rem 0;
        font-size: 2.5rem;
      }
      .demo-header p {
        margin: 0;
        font-size: 1.2rem;
        opacity: 0.9;
      }
      .demo-content {
        display: flex;
        flex-direction: column;
        gap: 2rem;
      }
      .demo-section {
        background: #16213e;
        border-radius: 12px;
        padding: 2rem;
        box-shadow: 0 4px 16px rgba(0, 0, 0, 0.3);
        border: 1px solid #2d3561;
      }
      .section-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 1.5rem;
        flex-wrap: wrap;
        gap: 1rem;
      }
      .section-header h2 {
        margin: 0;
        font-size: 1.8rem;
        color: #e0e0e0;
      }
      .search-input {
        padding: 0.75rem 1rem;
        border: 2px solid #2d3561;
        border-radius: 8px;
        font-size: 1rem;
        min-width: 250px;
        transition: border-color 0.2s;
        background: #0f1729;
        color: #e0e0e0;
      }
      .search-input:focus {
        outline: none;
        border-color: #667eea;
      }
      .search-input::placeholder {
        color: #6b7280;
      }
      .selected-info {
        background: #0f1729;
        padding: 1rem;
        border-radius: 8px;
        margin-bottom: 1rem;
        border-left: 4px solid #667eea;
      }
      .selected-info h3 {
        margin: 0 0 0.5rem 0;
        color: #667eea;
      }
      .selected-info p {
        margin: 0.25rem 0;
        color: #d1d5db;
      }
    `,
  ],
})
export default class Home implements OnInit {
  selectedCountry = signal<Country | null>(null);
  selectedCurrency = signal<Currency | null>(null);
  selectedTimezone = signal<Timezone | null>(null);

  filteredCountries = signal<Country[]>([]);
  filteredCurrencies = signal<Currency[]>([]);
  filteredTimezones = signal<Timezone[]>([]);

  countrySearch = '';
  currencySearch = '';
  timezoneSearch = '';

  private countryService = inject(CountryService);
  private currencyService = inject(CurrencyService);
  private timezoneService = inject(TimezoneService);

  ngOnInit(): void {
    this.filteredCountries.set(this.countryService.getAllCountries());
    this.filteredCurrencies.set(this.currencyService.getAllCurrencies());
    this.filteredTimezones.set(this.timezoneService.getAllTimezones());
  }

  filterCountries(): void {
    if (!this.countrySearch.trim()) {
      this.filteredCountries.set(this.countryService.getAllCountries());
    } else {
      this.filteredCountries.set(
        this.countryService.searchCountries(this.countrySearch)
      );
    }
  }

  filterCurrencies(): void {
    if (!this.currencySearch.trim()) {
      this.filteredCurrencies.set(this.currencyService.getAllCurrencies());
    } else {
      this.filteredCurrencies.set(
        this.currencyService.searchCurrencies(this.currencySearch)
      );
    }
  }

  filterTimezones(): void {
    if (!this.timezoneSearch.trim()) {
      this.filteredTimezones.set(this.timezoneService.getAllTimezones());
    } else {
      this.filteredTimezones.set(
        this.timezoneService.searchTimezones(this.timezoneSearch)
      );
    }
  }

  onCountrySelected(country: Country): void {
    this.selectedCountry.set(country);
  }

  onCurrencySelected(currency: Currency): void {
    this.selectedCurrency.set(currency);
  }

  onTimezoneSelected(timezone: Timezone): void {
    this.selectedTimezone.set(timezone);
  }

  formatAmount(amount: number, currencyCode: string): string {
    return this.currencyService.formatAmount(amount, currencyCode);
  }

  getCurrentTime(timezoneName: string): string {
    return this.timezoneService.getCurrentTime(timezoneName);
  }
}
