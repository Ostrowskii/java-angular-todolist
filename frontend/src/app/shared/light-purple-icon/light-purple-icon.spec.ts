import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LightPurpleIcon } from './light-purple-icon';

describe('LightPurpleIcon', () => {
  let component: LightPurpleIcon;
  let fixture: ComponentFixture<LightPurpleIcon>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LightPurpleIcon]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LightPurpleIcon);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
