import { Component } from '@angular/core';
import { FormControl } from '@angular/forms';
@Component({
  selector: 'app-task-form',
  standalone: false,
  templateUrl: './task-form.html',
  styleUrl: './task-form.scss'
})
export class TaskForm {
  value = 'Lavar louça';


  responsiblesForTheTask = new FormControl('');
  residents: string[] = ['Any', 'Pedro', 'Ricardo', 'Luciana'];

}
