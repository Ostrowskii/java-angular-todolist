import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";

// interfaces para enum
export type Priority = 'LOW' | 'MEDIUM' | 'HIGH';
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

  constructor(private http: HttpClient) {}

  addTask(task: Task): Observable<Task> {
    return this.http.post<Task>(this.apiUrl, task);
  }

  getTasks(): Observable<Task[]> {
    return this.http.get<Task[]>(this.apiUrl);
  }
}
