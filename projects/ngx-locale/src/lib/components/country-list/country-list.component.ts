import {
  Component,
  Input,
  Output,
  EventEmitter,
  forwardRef,
  ElementRef,
  HostListener,
  ContentChild,
  inject,
} from '@angular/core';
import { CommonModule, NgTemplateOutlet } from '@angular/common';
import {
  FormsModule,
  ControlValueAccessor,
  NG_VALUE_ACCESSOR,
} from '@angular/forms';
import { Country } from '../../models';
import {
  CountryOptionDirective,
  CountrySelectedDirective,
  CountryNoResultsDirective,
  CountryOptionContext,
  CountrySelectedContext,
} from './country-select.templates';

@Component({
  selector: 'lib-country-select',
  templateUrl: './country-list.component.html',
  styleUrl: './country-list.component.scss',
  imports: [
    CommonModule,
    FormsModule,
    NgTemplateOutlet,
    CountryOptionDirective,
    CountrySelectedDirective,
    CountryNoResultsDirective,
  ],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => CountrySelectComponent),
      multi: true,
    },
  ],
})
export class CountrySelectComponent implements ControlValueAccessor {
  @Input() countries: Country[] = [];
  @Input() placeholder = 'Select a country';
  @Input() disabled = false;
  @Input() pinnedCountryCodes: string[] = [];
  @Output() countrySelected = new EventEmitter<Country>();

  /** Set the value directly (alternative to ngModel/reactive forms) */
  @Input()
  set value(val: string | null) {
    this._value = val;
    this.updateSelectedCountry();
  }
  get value(): string | null {
    return this._value;
  }

  @ContentChild(CountryOptionDirective) optionTemplate?: CountryOptionDirective;
  @ContentChild(CountrySelectedDirective)
  selectedTemplate?: CountrySelectedDirective;
  @ContentChild(CountryNoResultsDirective)
  noResultsTemplate?: CountryNoResultsDirective;

  private elementRef = inject(ElementRef);

  isOpen = false;
  searchQuery = '';
  filteredPinnedCountries: Country[] = [];
  filteredOtherCountries: Country[] = [];
  selectedCountry: Country | null = null;
  private _value: string | null = null;

  private onChange: (value: string | null) => void = () => {};
  private onTouched: () => void = () => {};

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    if (!this.elementRef.nativeElement.contains(event.target)) {
      this.closeDropdown();
    }
  }

  ngOnChanges(): void {
    this.updateFilteredLists();
    this.updateSelectedCountry();
  }

  writeValue(val: string | null): void {
    this._value = val;
    this.updateSelectedCountry();
  }

  registerOnChange(fn: (value: string | null) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }

  toggleDropdown(): void {
    if (this.disabled) return;
    this.isOpen = !this.isOpen;
    if (this.isOpen) {
      this.searchQuery = '';
      this.updateFilteredLists();
    }
    this.onTouched();
  }

  closeDropdown(): void {
    this.isOpen = false;
    this.searchQuery = '';
  }

  selectCountry(country: Country): void {
    this._value = country.code;
    this.selectedCountry = country;
    this.onChange(this._value);
    this.countrySelected.emit(country);
    this.closeDropdown();
  }

  filterCountries(): void {
    this.updateFilteredLists();
  }

  get hasPinnedCountries(): boolean {
    return this.filteredPinnedCountries.length > 0;
  }

  get hasNoResults(): boolean {
    return (
      this.filteredPinnedCountries.length === 0 &&
      this.filteredOtherCountries.length === 0
    );
  }

  private updateFilteredLists(): void {
    const query = this.searchQuery.toLowerCase().trim();
    const pinnedCodesSet = new Set(
      this.pinnedCountryCodes.map((c) => c.toUpperCase())
    );

    const pinned: Country[] = [];
    const others: Country[] = [];

    for (const country of this.countries) {
      if (pinnedCodesSet.has(country.code.toUpperCase())) {
        pinned.push(country);
      } else {
        others.push(country);
      }
    }

    pinned.sort((a, b) => {
      const aIndex = this.pinnedCountryCodes.findIndex(
        (c) => c.toUpperCase() === a.code.toUpperCase()
      );
      const bIndex = this.pinnedCountryCodes.findIndex(
        (c) => c.toUpperCase() === b.code.toUpperCase()
      );
      return aIndex - bIndex;
    });

    if (query) {
      this.filteredPinnedCountries = pinned.filter(
        (country) =>
          country.name.toLowerCase().includes(query) ||
          country.code.toLowerCase().includes(query)
      );
      this.filteredOtherCountries = others.filter(
        (country) =>
          country.name.toLowerCase().includes(query) ||
          country.code.toLowerCase().includes(query)
      );
    } else {
      this.filteredPinnedCountries = pinned;
      this.filteredOtherCountries = others;
    }
  }

  getFlagUrl(code: string): string {
    return `/projects/ngx-locale/src/lib/assets/flags/${code.toLowerCase()}.svg`;
  }

  getOptionContext(country: Country): CountryOptionContext {
    return {
      $implicit: country,
      country,
      isSelected: country.code === this._value,
    };
  }

  getSelectedContext(country: Country): CountrySelectedContext {
    return {
      $implicit: country,
      country,
    };
  }

  private updateSelectedCountry(): void {
    if (this._value && this.countries.length) {
      this.selectedCountry =
        this.countries.find((c) => c.code === this._value) || null;
    } else {
      this.selectedCountry = null;
    }
  }
}
