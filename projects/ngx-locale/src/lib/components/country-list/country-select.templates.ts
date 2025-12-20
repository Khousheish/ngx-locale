import { Directive, TemplateRef } from '@angular/core';
import { Country } from '../../models';

/**
 * Context for the option template
 */
export interface CountryOptionContext {
  /** The country data (also available as implicit) */
  $implicit: Country;
  /** The country data */
  country: Country;
  /** Whether this option is currently selected */
  isSelected: boolean;
}

/**
 * Context for the selected value template
 */
export interface CountrySelectedContext {
  /** The selected country (also available as implicit) */
  $implicit: Country;
  /** The selected country */
  country: Country;
}

/**
 * Directive to mark a template as the custom option template.
 *
 * @example
 * ```html
 * <lib-country-select [countries]="countries" [(ngModel)]="code">
 *   <ng-template libCountryOption let-country let-isSelected="isSelected">
 *     <span [class.font-bold]="isSelected">
 *       {{ country.name }} ({{ country.dialCode }})
 *     </span>
 *   </ng-template>
 * </lib-country-select>
 * ```
 */
@Directive({
  selector: '[libCountryOption]',
  standalone: true,
})
export class CountryOptionDirective {
  constructor(public templateRef: TemplateRef<CountryOptionContext>) {}
}

/**
 * Directive to mark a template as the custom selected value template.
 *
 * @example
 * ```html
 * <lib-country-select [countries]="countries" [(ngModel)]="code">
 *   <ng-template libCountrySelected let-country>
 *     {{ country.code }} - {{ country.name }}
 *   </ng-template>
 * </lib-country-select>
 * ```
 */
@Directive({
  selector: '[libCountrySelected]',
  standalone: true,
})
export class CountrySelectedDirective {
  constructor(public templateRef: TemplateRef<CountrySelectedContext>) {}
}

/**
 * Directive to mark a template as the custom no-results template.
 *
 * @example
 * ```html
 * <lib-country-select [countries]="countries" [(ngModel)]="code">
 *   <ng-template libCountryNoResults>
 *     <div class="custom-empty">No countries match your search</div>
 *   </ng-template>
 * </lib-country-select>
 * ```
 */
@Directive({
  selector: '[libCountryNoResults]',
  standalone: true,
})
export class CountryNoResultsDirective {
  constructor(public templateRef: TemplateRef<void>) {}
}

