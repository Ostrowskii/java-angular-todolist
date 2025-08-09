import { Component, signal } from '@angular/core';
import { TodoListPage } from './modules/todo/pages/todo-list-page/todo-list-page';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('frontend');
}
