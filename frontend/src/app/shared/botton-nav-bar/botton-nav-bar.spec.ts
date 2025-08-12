import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BottonNavBar } from './botton-nav-bar';

describe('BottonNavBar', () => {
  let component: BottonNavBar;
  let fixture: ComponentFixture<BottonNavBar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [BottonNavBar]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BottonNavBar);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
