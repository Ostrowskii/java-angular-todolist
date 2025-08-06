import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DarkPurpleIcon } from './dark-purple-icon';

describe('DarkPurpleIcon', () => {
  let component: DarkPurpleIcon;
  let fixture: ComponentFixture<DarkPurpleIcon>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DarkPurpleIcon]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DarkPurpleIcon);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
