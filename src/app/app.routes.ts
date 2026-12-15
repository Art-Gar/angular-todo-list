import { Routes } from '@angular/router';
import { TodoList } from './todo-list/todo-list';
import { TodoAdd } from './todo-add/todo-add';
import { TodoEdit } from './todo-edit/todo-edit';

export const routes: Routes = [
  { path: '', component: TodoList },
  { path: 'add', component: TodoAdd },
  { path: 'edit/:id', component: TodoEdit },
  { path: '**', redirectTo: '' },
];
