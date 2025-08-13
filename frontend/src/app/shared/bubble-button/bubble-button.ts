import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-bubble-button',
  standalone: false,
  templateUrl: './bubble-button.html',
  styleUrl: './bubble-button.scss'
})
export class BubbleButton {
  @Input() iconName : String = 'cleaning_services';
  @Input() bgColor : String = 'bg-violet-600';
  @Input() wSize: String = 'clamp(2.50rem,6vw,3.5rem)'
  @Input() tSize: String = 'clamp(1.5rem,3vw,2rem)'


  @Output() clicked = new EventEmitter<void>();
}
