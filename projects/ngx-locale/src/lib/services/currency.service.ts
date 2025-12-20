import { Injectable } from '@angular/core';
import { Currency } from '../models';
import currenciesData from '../data/currencies.json';

@Injectable({
  providedIn: 'root'
})
export class CurrencyService {
  private currencies: Currency[] = currenciesData;

  getAllCurrencies(): Currency[] {
    return [...this.currencies];
  }

  getCurrencyByCode(code: string): Currency | undefined {
    return this.currencies.find(c => c.code === code);
  }

  searchCurrencies(query: string): Currency[] {
    const lowerQuery = query.toLowerCase();
    return this.currencies.filter(c => 
      c.code.toLowerCase().includes(lowerQuery) || 
      c.name.toLowerCase().includes(lowerQuery)
    );
  }

  formatAmount(amount: number, currencyCode: string): string {
    const currency = this.getCurrencyByCode(currencyCode);
    if (!currency) return `${amount}`;
    return `${currency.symbol}${amount.toFixed(2)}`;
  }
}

