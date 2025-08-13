import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormControl } from '@angular/forms';
@Component({
  selector: 'app-task-form',
  standalone: false,
  templateUrl: './task-form.html',
  styleUrl: './task-form.scss'
})
export class TaskForm {
  value = 'Lavar louça';
  responsiblesForTheTask = new FormControl('');
  residents: string[] = ['Mon', 'Tue', 'Wen', 'Thu', 'Fri', 'Sat', 'Sun'];

  task = {
    name: '',
    description: '',
    date: null,
    priority: '1'
  }

 constructor(private http: HttpClient) {}


  addUniqueTask(){
    this.http.post('/api/tasks', this.task).subscribe(()=>{
      
    })
  }
  
}
