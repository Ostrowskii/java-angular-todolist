import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";

export interface Task{
  id?: number;       
  name: string;
  description?: string; 
  date: string;      
  priority: number;
}

@Injectable({providedIn: 'root'})
export class TaskService {
    private apiUrl = 'http://localhost:8080/tasks';

    constructor(private http: HttpClient){}

    addTask(task: Task): Observable<Task> {
        return this.http.post<Task>(this.apiUrl, task);
    }

    getTasks(): Observable<Task[]>{
    return this.http.get<Task[]>(this.apiUrl);
    }
}