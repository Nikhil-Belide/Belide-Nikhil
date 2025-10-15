import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TaskService, Task } from './task.service';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="container">
      <header class="header">
        <h1>Tasks</h1>
        <a routerLink="/tasks/new" class="btn primary">New Task</a>
      </header>

      <section *ngIf="tasks().length; else empty">
        <ul class="task-list">
          <li *ngFor="let task of tasks()" class="task-item" [class.done]="task.status === 'done'">
            <div class="title">
              <a [routerLink]="['/tasks', task._id]">{{ task.title }}</a>
            </div>
            <div class="meta">
              <span class="status" [attr.data-status]="task.status">{{ task.status }}</span>
              <span *ngIf="task.dueDate">Due: {{ task.dueDate | date: 'mediumDate' }}</span>
            </div>
            <button class="btn danger" (click)="onDelete(task)">Delete</button>
          </li>
        </ul>
      </section>

      <ng-template #empty>
        <div class="empty">No tasks yet. Create your first task!</div>
      </ng-template>
    </div>
  `,
  styles: [`
    .container { max-width: 900px; margin: 24px auto; padding: 0 16px; }
    .header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px; }
    .btn { border: 0; padding: 8px 12px; border-radius: 6px; cursor: pointer; text-decoration: none; }
    .btn.primary { background: #2563eb; color: white; }
    .btn.danger { background: #ef4444; color: white; }
    .task-list { list-style: none; padding: 0; display: grid; gap: 12px; }
    .task-item { display: grid; grid-template-columns: 1fr auto auto; gap: 8px; align-items: center; padding: 12px; border: 1px solid #e5e7eb; border-radius: 8px; }
    .task-item.done { opacity: 0.7; }
    .title a { font-weight: 600; color: #111827; text-decoration: none; }
    .meta { color: #6b7280; display: flex; gap: 12px; align-items: center; }
    .status[data-status='todo'] { color: #2563eb; }
    .status[data-status='in-progress'] { color: #d97706; }
    .status[data-status='done'] { color: #059669; }
  `]
})
export class TaskListComponent {
  private taskService = inject(TaskService);
  tasks = signal<Task[]>([]);

  constructor() {
    this.load();
  }

  load(): void {
    this.taskService.list().subscribe(tasks => this.tasks.set(tasks));
  }

  onDelete(task: Task): void {
    if (!task._id) return;
    if (!confirm(`Delete task "${task.title}"?`)) return;
    this.taskService.delete(task._id).subscribe(() => this.load());
  }
}
