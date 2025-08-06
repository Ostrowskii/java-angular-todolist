import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-bubble-icon',
  standalone: false,
  templateUrl: './bubble-icon.html',
  styleUrl: './bubble-icon.scss'
})
export class BubbleIcon {
  @Input() iconName : String = 'cleaning_services';
  @Input() bgColor : String = 'bg-purple-700';
}
