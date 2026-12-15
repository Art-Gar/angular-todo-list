import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { TodoService } from '../todo-service';

@Component({
  selector: 'app-todo-edit',
  imports: [CommonModule, FormsModule],
  templateUrl: './todo-edit.html',
  styleUrl: './todo-edit.css',
})
export class TodoEdit implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  public todoService = inject(TodoService);

  id: string = '';
  title: string = '';
  text: string = '';

  ngOnInit(): void {
    const routeId = this.route.snapshot.paramMap.get('id');
    if (routeId) {
      this.id = routeId;
      const existing = this.todoService.getTodoById(this.id);
      if (existing) {
        this.title = existing.title;
        this.text = existing.text;
      } else {
        this.todoService.fetchTodoById(this.id).subscribe({
          next: (data) => {
            if (data) {
              this.title = data.title;
              this.text = data.text;
            }
          },
          error: (err) => {
            console.error('Error fetching todo for edit:', err);
          },
        });
      }
    }
  }

  saveTodo(): void {
    if (!this.id) {
      return;
    }

    if (this.title.trim() || this.text.trim()) {
      this.todoService.updateTodo(this.id, this.title, this.text, () => {
        this.router.navigate(['/']);
      });
    }
  }

  cancel(): void {
    this.router.navigate(['/']);
  }
}
