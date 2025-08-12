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
  // @Input() onClick: String = '';
  @Output() clicked = new EventEmitter<void>();
}
