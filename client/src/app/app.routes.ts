import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./tasks/task-list.component').then(m => m.TaskListComponent) },
  { path: 'tasks/new', loadComponent: () => import('./tasks/task-edit.component').then(m => m.TaskEditComponent) },
  { path: 'tasks/:id', loadComponent: () => import('./tasks/task-edit.component').then(m => m.TaskEditComponent) },
  { path: '**', redirectTo: '' }
];
