import { App } from './app';

import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { TodoModule } from './modules/todo/todo-module';
import { SharedModule } from './shared/shared-module';
import { TodoListPage } from './modules/todo/pages/todo-list-page/todo-list-page';

@NgModule({
  declarations: [
    App,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    TodoModule,
    SharedModule,
    TodoListPage,
  ],
  providers: [
    provideBrowserGlobalErrorListeners()
  ],
  bootstrap: [App]
})
export class AppModule { }
