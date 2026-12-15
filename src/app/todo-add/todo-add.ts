import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TodoService } from '../todo-service';

@Component({
  selector: 'app-todo-add',
  imports: [CommonModule, FormsModule],
  templateUrl: './todo-add.html',
  styleUrl: './todo-add.css',
})
export class TodoAdd {
  private router = inject(Router);
  public todoService = inject(TodoService);

  title: string = '';
  text: string = '';

  addTodo(): void {
    if (this.title.trim() || this.text.trim()) {
      this.todoService.addTodo(this.title, this.text, () => {
        this.router.navigate(['/']);
      });
    }
  }

  cancel(): void {
    this.router.navigate(['/']);
  }
}
