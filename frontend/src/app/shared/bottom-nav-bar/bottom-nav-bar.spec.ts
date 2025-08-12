import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BottomNavBar } from './bottom-nav-bar';

describe('BottomNavBar', () => {
  let component: BottomNavBar;
  let fixture: ComponentFixture<BottomNavBar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [BottomNavBar]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BottomNavBar);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
