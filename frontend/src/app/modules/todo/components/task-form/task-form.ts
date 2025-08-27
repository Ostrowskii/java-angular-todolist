import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormControl } from '@angular/forms';
import { TaskService } from '../../../../services/task.service';
@Component({
  selector: 'app-task-form',
  standalone: false,
  templateUrl: './task-form.html',
  styleUrl: './task-form.scss'
})
export class TaskForm {
  // value = 'Lavar louça';
  // responsiblesForTheTask = new FormControl('');
  residents: string[] = ['Mon', 'Tue', 'Wen', 'Thu', 'Fri', 'Sat', 'Sun'];

  task = {
    name: '',
    description: '',
    date: new Date(),
    priority: 1
  }

  constructor(private taskService: TaskService) { }


  addUniqueTask() {
    const taskToSend = { ...this.task, date: this.task.date.toISOString().split('T')[0] };
    this.taskService.addTask(taskToSend).subscribe({
      next: () => console.log('Task successfully added!'),
      error: err => console.error('Error while trying to add task', err)
    });
  }


}
