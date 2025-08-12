import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BubbleButton } from './bubble-button';

describe('BubbleButton', () => {
  let component: BubbleButton;
  let fixture: ComponentFixture<BubbleButton>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [BubbleButton]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BubbleButton);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
