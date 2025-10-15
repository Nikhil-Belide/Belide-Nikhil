import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { TaskService, Task } from './task.service';

@Component({
  selector: 'app-task-edit',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="container">
      <a routerLink="/" class="link">← Back</a>
      <h2>{{ id() ? 'Edit Task' : 'New Task' }}</h2>

      <form (ngSubmit)="onSubmit()" #f="ngForm" class="form">
        <label>
          <span>Title</span>
          <input name="title" [(ngModel)]="model.title" required />
        </label>

        <label>
          <span>Description</span>
          <textarea name="description" [(ngModel)]="model.description" rows="4"></textarea>
        </label>

        <label>
          <span>Status</span>
          <select name="status" [(ngModel)]="model.status">
            <option value="todo">To do</option>
            <option value="in-progress">In progress</option>
            <option value="done">Done</option>
          </select>
        </label>

        <label>
          <span>Due date</span>
          <input type="date" name="dueDate" [(ngModel)]="model.dueDate" />
        </label>

        <div class="actions">
          <button class="btn" type="submit">{{ id() ? 'Save' : 'Create' }}</button>
          <button class="btn secondary" type="button" (click)="onCancel()">Cancel</button>
        </div>
      </form>
    </div>
  `,
  styles: [`
    .container { max-width: 720px; margin: 24px auto; padding: 0 16px; }
    .link { color: #2563eb; text-decoration: none; }
    form.form { display: grid; gap: 12px; margin-top: 12px; }
    label { display: grid; gap: 6px; }
    input, textarea, select { padding: 8px 10px; border: 1px solid #e5e7eb; border-radius: 6px; }
    .actions { display: flex; gap: 8px; }
    .btn { border: 0; background: #111827; color: #fff; padding: 10px 14px; border-radius: 8px; cursor: pointer; }
    .btn.secondary { background: #6b7280; }
  `]
})
export class TaskEditComponent {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private taskService = inject(TaskService);

  id = signal<string | null>(null);
  model: Task = { title: '', description: '', status: 'todo', dueDate: null };

  constructor() {
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      this.id.set(id);
      if (id) {
        this.taskService.get(id).subscribe(task => {
          // Convert ISO date to yyyy-MM-dd for input[type=date]
          const due = task.dueDate ? new Date(task.dueDate).toISOString().slice(0, 10) : null;
          this.model = { ...task, dueDate: due } as Task;
        });
      }
    });
  }

  onSubmit(): void {
    const payload: Partial<Task> = {
      title: this.model.title,
      description: this.model.description,
      status: this.model.status,
      dueDate: this.model.dueDate ? new Date(this.model.dueDate).toISOString() : null,
    };

    const id = this.id();
    const req = id ? this.taskService.update(id, payload) : this.taskService.create(payload);
    req.subscribe(() => this.router.navigateByUrl('/'));
  }

  onCancel(): void {
    this.router.navigateByUrl('/');
  }
}
