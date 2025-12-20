import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Timezone } from '../../models';

@Component({
  selector: 'lib-timezone-list',
  imports: [CommonModule],
  template: `
    <div class="timezone-list">
      <div *ngFor="let timezone of timezones" 
           class="timezone-item"
           (click)="onTimezoneClick(timezone)">
        <div class="timezone-info">
          <div class="timezone-name">{{ timezone.name }}</div>
          <div class="timezone-details">
            <span class="offset">{{ timezone.offset }}</span>
            <span class="abbr">{{ timezone.abbreviation }}</span>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .timezone-list {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }
    .timezone-item {
      display: flex;
      align-items: center;
      padding: 1rem;
      border: 1px solid #2d3561;
      border-radius: 8px;
      cursor: pointer;
      transition: all 0.2s;
      background: #0f1729;
    }
    .timezone-item:hover {
      background-color: #1e2847;
      border-color: #f59e0b;
      transform: translateY(-2px);
      box-shadow: 0 4px 8px rgba(245, 158, 11, 0.2);
    }
    .timezone-info {
      flex: 1;
    }
    .timezone-name {
      font-weight: 600;
      font-size: 1.1rem;
      margin-bottom: 0.25rem;
      color: #e0e0e0;
    }
    .timezone-details {
      display: flex;
      gap: 1rem;
      font-size: 0.9rem;
    }
    .offset {
      color: #f59e0b;
      font-weight: 500;
    }
    .abbr {
      color: #9ca3af;
    }
  `]
})
export class TimezoneListComponent {
  @Input() timezones: Timezone[] = [];
  @Output() timezoneSelected = new EventEmitter<Timezone>();

  onTimezoneClick(timezone: Timezone): void {
    this.timezoneSelected.emit(timezone);
  }
}

