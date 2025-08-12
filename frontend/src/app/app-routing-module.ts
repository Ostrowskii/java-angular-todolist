import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

//my modules
import { TodoListPage } from './modules/todo/pages/todo-list-page/todo-list-page';

const routes: Routes = [
  {
    path: 'todolist',
    component: TodoListPage
  },
  {
    path: '',
    redirectTo:'todolist',
    pathMatch:'full'
  },
  {
    path: '**',
    redirectTo:'todolist',
    
  }

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
