import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { TodoData, TodoStorageService } from './todo-storage-service';

export interface Todo {
  id?: string;
  title: string;
  text: string;
}

@Injectable({
  providedIn: 'root',
})
export class TodoService {
  private storageService = inject(TodoStorageService);
  todos: Todo[] = [];

  constructor() {
    this.loadTodos();
  }

  loadTodos(): void {
    this.storageService.fetchTodos().subscribe({
      next: (data) => {
        this.todos = [];
        if (data) {
          for (const key of Object.keys(data)) {
            this.todos.push({
              id: key,
              title: data[key].title,
              text: data[key].text,
            });
          }
        }
      },
      error: (err) => {
        console.error('Error loading todos from storage:', err);
      },
    });
  }

  getTodoById(id: string): Todo | undefined {
    return this.todos.find((t) => t.id === id);
  }

  fetchTodoById(id: string): Observable<TodoData> {
    return this.storageService.fetchTodoById(id);
  }

  addTodo(title: string, text: string, onComplete?: () => void): void {
    const trimmedTitle = title.trim();
    const trimmedText = text.trim();

    if (!trimmedTitle && !trimmedText) {
      return;
    }

    const newTodo = {
      title: trimmedTitle,
      text: trimmedText,
    };

    this.storageService.saveTodo(newTodo).subscribe({
      next: (response) => {
        this.todos.push({
          id: response.name,
          ...newTodo,
        });
        if (onComplete) {
          onComplete();
        }
      },
      error: (err) => {
        console.error('Error adding todo to storage:', err);
      },
    });
  }

  updateTodo(
    id: string,
    title: string,
    text: string,
    onComplete?: () => void
  ): void {
    const trimmedTitle = title.trim();
    const trimmedText = text.trim();

    if (!trimmedTitle && !trimmedText) {
      return;
    }

    const updatedData = {
      title: trimmedTitle,
      text: trimmedText,
    };

    this.storageService.updateTodo(id, updatedData).subscribe({
      next: () => {
        const existing = this.todos.find((t) => t.id === id);
        if (existing) {
          existing.title = trimmedTitle;
          existing.text = trimmedText;
        }
        if (onComplete) {
          onComplete();
        }
      },
      error: (err) => {
        console.error('Error updating todo in storage:', err);
      },
    });
  }

  deleteTodo(index: number): void {
    const todo = this.todos[index];
    if (!todo) {
      return;
    }

    if (todo.id) {
      this.storageService.deleteTodo(todo.id).subscribe({
        next: () => {
          this.todos.splice(index, 1);
        },
        error: (err) => {
          console.error('Error deleting todo from storage:', err);
        },
      });
    } else {
      this.todos.splice(index, 1);
    }
  }
}
