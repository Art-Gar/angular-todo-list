import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../environments/environment';

export interface TodoData {
  title: string;
  text: string;
}

@Injectable({
  providedIn: 'root',
})
export class TodoStorageService {
  private http = inject(HttpClient);
  private firebaseUrl = environment.firebaseUrl.endsWith('/')
    ? environment.firebaseUrl
    : `${environment.firebaseUrl}/`;

  fetchTodos(): Observable<{ [key: string]: TodoData }> {
    return this.http.get<{ [key: string]: TodoData }>(
      `${this.firebaseUrl}todos.json`
    );
  }

  fetchTodoById(id: string): Observable<TodoData> {
    return this.http.get<TodoData>(
      `${this.firebaseUrl}todos/${id}.json`
    );
  }

  saveTodo(todo: TodoData): Observable<{ name: string }> {
    return this.http.post<{ name: string }>(
      `${this.firebaseUrl}todos.json`,
      todo
    );
  }

  updateTodo(id: string, todo: TodoData): Observable<TodoData> {
    return this.http.patch<TodoData>(
      `${this.firebaseUrl}todos/${id}.json`,
      todo
    );
  }

  deleteTodo(id: string): Observable<void> {
    return this.http.delete<void>(
      `${this.firebaseUrl}todos/${id}.json`
    );
  }
}
