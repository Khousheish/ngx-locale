import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Currency } from '../../models';

@Component({
  selector: 'lib-currency-list',
  imports: [CommonModule],
  template: `
    <div class="currency-list">
      <div *ngFor="let currency of currencies" 
           class="currency-item"
           (click)="onCurrencyClick(currency)">
        <div class="currency-symbol">{{ currency.symbol }}</div>
        <div class="currency-info">
          <div class="currency-code">{{ currency.code }}</div>
          <div class="currency-name">{{ currency.name }}</div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .currency-list {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
      gap: 1rem;
    }
    .currency-item {
      display: flex;
      align-items: center;
      padding: 1rem;
      border: 1px solid #2d3561;
      border-radius: 8px;
      cursor: pointer;
      transition: all 0.2s;
      background: #0f1729;
    }
    .currency-item:hover {
      background-color: #1e2847;
      border-color: #10b981;
      transform: translateY(-2px);
      box-shadow: 0 4px 8px rgba(16, 185, 129, 0.2);
    }
    .currency-symbol {
      font-size: 2rem;
      margin-right: 1rem;
      font-weight: bold;
      color: #10b981;
    }
    .currency-info {
      flex: 1;
    }
    .currency-code {
      font-weight: 600;
      font-size: 1.1rem;
      margin-bottom: 0.25rem;
      color: #e0e0e0;
    }
    .currency-name {
      font-size: 0.9rem;
      color: #9ca3af;
    }
  `]
})
export class CurrencyListComponent {
  @Input() currencies: Currency[] = [];
  @Output() currencySelected = new EventEmitter<Currency>();

  onCurrencyClick(currency: Currency): void {
    this.currencySelected.emit(currency);
  }
}

