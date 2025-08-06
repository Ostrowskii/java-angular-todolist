import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-dark-purple-icon',
  standalone: false,
  templateUrl: './dark-purple-icon.html',
  styleUrl: './dark-purple-icon.scss'
})
export class DarkPurpleIcon {

  @Input() iconName : String = 'cleaning_services'
}
