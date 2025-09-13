import { ChangeDetectionStrategy, ChangeDetectorRef, Component, inject } from '@angular/core';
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

  constructor(private taskService: TaskService, private cdr: ChangeDetectorRef
  ) { }

  ngOnInit() {
    this.taskService.tasks$.subscribe(tasks => {
      this.tasks = tasks;
      this.cdr.markForCheck();
    });
    this.taskService.loadTasks();

  }

}




