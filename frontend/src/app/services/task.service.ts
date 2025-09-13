import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { BehaviorSubject, Observable, tap } from "rxjs";

// interfaces para enum
export enum Priority {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH'
}

export enum CompletionStatus {
  NOT_STARTED = 'NOT_STARTED',
  ON_GOING = 'ON_GOING',
  FINISHED = 'FINISHED'
}

export interface Task {
  id?: number;
  name: string;
  description?: string;
  createdAt?: string;
  priority: Priority;
  completionStatus?: CompletionStatus;
  rewardPoints?: number;
  responsible?: { id: number; name?: string };
}

@Injectable({ providedIn: 'root' })
export class TaskService {
  private apiUrl = 'http://localhost:8080/tasks';

  constructor(private http: HttpClient) { }

  // addTask(task: Task): Observable<Task> {
  //   return this.http.post<Task>(this.apiUrl, task);
  // }

  getTasks(): Observable<Task[]> {
    return this.http.get<Task[]>(this.apiUrl);
  }

  private tasksSubject = new BehaviorSubject<Task[]>([]);
  tasks$ = this.tasksSubject.asObservable();

  loadTasks(): void {
    this.http.get<Task[]>(this.apiUrl).subscribe({
      next: (tasks) => this.tasksSubject.next(tasks),
      error: (err) => console.error('Erro ao carregar tasks', err)
    });
  }
  addTask(task: Task): Observable<Task> {
    return this.http.post<Task>(this.apiUrl, task).pipe(
      tap(() => this.loadTasks()) // Atualiza lista após adicionar
    );
  }

}
