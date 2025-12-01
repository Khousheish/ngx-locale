import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NgxLocale } from './ngx-locale';

describe('NgxLocale', () => {
  let component: NgxLocale;
  let fixture: ComponentFixture<NgxLocale>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NgxLocale]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NgxLocale);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
