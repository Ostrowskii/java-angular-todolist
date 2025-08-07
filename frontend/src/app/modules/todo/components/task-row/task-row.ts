import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-task-row',
  standalone: false,
  templateUrl: './task-row.html',
  styleUrl: './task-row.scss'
})
export class TaskRow {
  @Input() taskName : String = 'lava a louça';
  @Input() personName : String = 'any person';
  @Input() iconName : String = 'pill';
}
