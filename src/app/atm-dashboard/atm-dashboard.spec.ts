import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AtmDashboard } from './atm-dashboard';

describe('AtmDashboard', () => {
  let component: AtmDashboard;
  let fixture: ComponentFixture<AtmDashboard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AtmDashboard],
    }).compileComponents();

    fixture = TestBed.createComponent(AtmDashboard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
