import { Injectable } from '@angular/core';
import { Timezone } from '../models';
import timezonesData from '../data/timezones.json';

@Injectable({
  providedIn: 'root'
})
export class TimezoneService {
  private timezones: Timezone[] = timezonesData;

  getAllTimezones(): Timezone[] {
    return [...this.timezones];
  }

  getTimezoneByName(name: string): Timezone | undefined {
    return this.timezones.find(t => t.name === name);
  }

  searchTimezones(query: string): Timezone[] {
    const lowerQuery = query.toLowerCase();
    return this.timezones.filter(t => 
      t.name.toLowerCase().includes(lowerQuery) || 
      t.abbreviation.toLowerCase().includes(lowerQuery)
    );
  }

  getCurrentTime(timezoneName: string): string {
    try {
      const date = new Date();
      return date.toLocaleString('en-US', { timeZone: timezoneName });
    } catch (error) {
      return 'Invalid timezone';
    }
  }
}

