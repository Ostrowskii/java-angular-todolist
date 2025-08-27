import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Task, TaskService } from '../../../../services/task.service';

@Component({
  selector: 'app-todo-list-page',
  templateUrl: './todo-list-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false,
  
  styleUrl: './todo-list-page.scss'
})
export class TodoListPage {

tasks: Task[] = [];

  constructor(private taskService: TaskService) {}

  ngOnInit() {
    this.loadTasks();
  }

  loadTasks() {
    this.taskService.getTasks().subscribe({
      next: (data) => this.tasks = data,
      error: (err) => console.error('Erro ao carregar tasks', err)
    });
  }


  

}
