import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Country } from '../../models';

@Component({
  selector: 'lib-country-list',
  imports: [CommonModule],
  template: `
    <div class="country-list">
      <div
        *ngFor="let country of countries"
        class="country-item"
        (click)="onCountryClick(country)"
      >
        <img
          [src]="
            '/projects/ngx-locale/src/lib/assets/flags/' +
            country.code.toLowerCase() +
            '.svg'
          "
          [alt]="country.name + ' flag'"
          class="flag"
        />
        <div class="country-info">
          <div class="country-name">{{ country.name }}</div>
          <div class="country-details">
            <span>{{ country.code }}</span>
            <span>{{ country.dialCode }}</span>
            <span>{{ country.currency }}</span>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      .country-list {
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
      }
      .country-item {
        display: flex;
        align-items: center;
        padding: 1rem;
        border: 1px solid #2d3561;
        border-radius: 8px;
        cursor: pointer;
        transition: all 0.2s;
        background: #0f1729;
      }
      .country-item:hover {
        background-color: #1e2847;
        border-color: #667eea;
        transform: translateY(-2px);
        box-shadow: 0 4px 8px rgba(102, 126, 234, 0.2);
      }
      .flag {
        width: 3rem;
        height: 2rem;
        margin-right: 1rem;
        object-fit: cover;
        border-radius: 4px;
        box-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
      }
      .country-info {
        flex: 1;
      }
      .country-name {
        font-weight: 600;
        font-size: 1.1rem;
        margin-bottom: 0.25rem;
        color: #e0e0e0;
      }
      .country-details {
        display: flex;
        gap: 1rem;
        font-size: 0.9rem;
        color: #9ca3af;
      }
    `,
  ],
})
export class CountryListComponent {
  @Input() countries: Country[] = [];
  @Output() countrySelected = new EventEmitter<Country>();

  onCountryClick(country: Country): void {
    this.countrySelected.emit(country);
  }
}
