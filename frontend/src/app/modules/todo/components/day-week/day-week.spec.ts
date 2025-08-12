import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DayWeek } from './day-week';

describe('DayWeek', () => {
  let component: DayWeek;
  let fixture: ComponentFixture<DayWeek>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DayWeek]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DayWeek);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
