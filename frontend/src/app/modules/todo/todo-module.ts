import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TodoListPage } from './pages/todo-list-page/todo-list-page';
import { TaskRow } from './components/task-row/task-row';
import { TaskForm } from './components/task-form/task-form';


import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatSelectModule } from '@angular/material/select';
import { SharedModule } from '../../shared/shared-module';



@NgModule({
  declarations: [
    TodoListPage,
    TaskRow,
    TaskForm
  ],
  imports: [
    CommonModule, MatFormFieldModule, MatInputModule, FormsModule, MatButtonModule, MatIconModule,
    ReactiveFormsModule, MatSelectModule, SharedModule
  ],
  exports: [
    TodoListPage
  ]
})
export class TodoModule { 


}
