import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';

import { TodoStorageService } from './todo-storage-service';

describe('TodoStorageService', () => {
  let service: TodoStorageService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(TodoStorageService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
