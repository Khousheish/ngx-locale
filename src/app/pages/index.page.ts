import {
  Component,
  OnInit,
  signal,
  inject,
  computed,
  ChangeDetectionStrategy,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { form, Field } from '@angular/forms/signals';
import {
  CountryService,
  CurrencyService,
  TimezoneService,
  CountrySelectComponent,
  CurrencyListComponent,
  TimezoneListComponent,
  Country,
  Currency,
  Timezone,
} from 'ngx-locale';

/** Form model interface */
interface DemoFormModel {
  countryCode: string;
  currencySearch: string;
  timezoneSearch: string;
}

@Component({
  selector: 'app-home',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    CommonModule,
    Field,
    CountrySelectComponent,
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
            <h2>🌎 Country Select</h2>
          </div>
          <div class="form-group">
            <label class="form-label">Select a country:</label>
            <lib-country-select
              [countries]="allCountries()"
              [pinnedCountryCodes]="['US', 'GB', 'CA']"
              [value]="demoForm.countryCode().value()"
              (countrySelected)="onCountrySelected($event)"
              placeholder="Choose your country..."
            ></lib-country-select>
          </div>
          @if (selectedCountry()) {
          <div class="selected-info">
            <h3>Selected Country:</h3>
            <p>
              <strong>{{ selectedCountry()?.name }}</strong>
              ({{ selectedCountry()?.code }})
            </p>
            <p>Dial Code: {{ selectedCountry()?.dialCode }}</p>
            <p>Currency: {{ selectedCountry()?.currency }}</p>
            <p>Timezone: {{ selectedCountry()?.timezone }}</p>
            <p>Continent: {{ selectedCountry()?.continent }}</p>
            <p class="form-value">
              Signal Form Value:
              <code>{{ demoForm.countryCode().value() }}</code>
            </p>
          </div>
          }
        </section>

        <!-- Currencies Section -->
        <section class="demo-section">
          <div class="section-header">
            <h2>💱 Currencies</h2>
            <input
              type="text"
              [field]="demoForm.currencySearch"
              placeholder="Search currencies..."
              class="search-input"
            />
          </div>
          @if (selectedCurrency()) {
          <div class="selected-info">
            <h3>Selected Currency:</h3>
            <p>
              <strong>
                {{ selectedCurrency()?.symbol }}
                {{ selectedCurrency()?.name }}
              </strong>
              ({{ selectedCurrency()?.code }})
            </p>
            <p>
              Example:
              {{ formatAmount(1000, selectedCurrency()?.code || '') }}
            </p>
          </div>
          }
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
              [field]="demoForm.timezoneSearch"
              placeholder="Search timezones..."
              class="search-input"
            />
          </div>
          @if (selectedTimezone()) {
          <div class="selected-info">
            <h3>Selected Timezone:</h3>
            <p>
              <strong>{{ selectedTimezone()?.name }}</strong>
            </p>
            <p>Offset: {{ selectedTimezone()?.offset }}</p>
            <p>Abbreviation: {{ selectedTimezone()?.abbreviation }}</p>
            <p>
              Current Time:
              {{ getCurrentTime(selectedTimezone()?.name || '') }}
            </p>
          </div>
          }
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
      .form-group {
        margin-bottom: 1.5rem;
      }
      .form-label {
        display: block;
        margin-bottom: 0.5rem;
        color: #9ca3af;
        font-weight: 500;
      }
      .form-value {
        margin-top: 0.75rem;
        padding-top: 0.75rem;
        border-top: 1px solid #2d3561;
      }
      .form-value code {
        background: #1a2235;
        padding: 0.25rem 0.5rem;
        border-radius: 4px;
        color: #10b981;
        font-family: 'Fira Code', 'Consolas', monospace;
      }
    `,
  ],
})
export default class Home implements OnInit {
  private countryService = inject(CountryService);
  private currencyService = inject(CurrencyService);
  private timezoneService = inject(TimezoneService);

  // Signal Forms: Model signal
  formModel = signal<DemoFormModel>({
    countryCode: '',
    currencySearch: '',
    timezoneSearch: '',
  });

  // Signal Forms: Create field tree from model
  demoForm = form(this.formModel);

  // Selected items (derived from form or events)
  selectedCurrency = signal<Currency | null>(null);
  selectedTimezone = signal<Timezone | null>(null);

  // Data signals
  allCountries = signal<Country[]>([]);
  allCurrencies = signal<Currency[]>([]);
  allTimezones = signal<Timezone[]>([]);

  // Computed: Get selected country from form value
  selectedCountry = computed(() => {
    const code = this.demoForm.countryCode().value();
    if (!code) return null;
    return this.allCountries().find((c) => c.code === code) || null;
  });

  // Computed filtered lists using Signal Forms field values
  filteredCurrencies = computed(() => {
    const query = this.demoForm.currencySearch().value().trim();
    if (!query) {
      return this.allCurrencies();
    }
    return this.currencyService.searchCurrencies(query);
  });

  filteredTimezones = computed(() => {
    const query = this.demoForm.timezoneSearch().value().trim();
    if (!query) {
      return this.allTimezones();
    }
    return this.timezoneService.searchTimezones(query);
  });

  ngOnInit(): void {
    this.allCountries.set(this.countryService.getAllCountries());
    this.allCurrencies.set(this.currencyService.getAllCurrencies());
    this.allTimezones.set(this.timezoneService.getAllTimezones());
  }

  onCountrySelected(country: Country): void {
    // Update the Signal Forms field value
    this.demoForm.countryCode().value.set(country.code);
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
