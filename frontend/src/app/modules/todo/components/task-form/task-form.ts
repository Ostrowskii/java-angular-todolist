import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { TaskService, Task, Priority, CompletionStatus } from '../../../../services/task.service';

@Component({
  selector: 'app-task-form',
  standalone: false,
  templateUrl: './task-form.html',
  styleUrls: ['./task-form.scss']
})
export class TaskForm {
  taskForm: FormGroup;

  priorities: Priority[] = ['LOW', 'MEDIUM', 'HIGH'];
  // statuses: CompletionStatus[] = ['NOT_STARTED', 'ON_GOING', 'FINISHED'];

  statuses = [
  { value: CompletionStatus.NOT_STARTED, label: 'Not Started' },
  { value: CompletionStatus.ON_GOING, label: 'In Progress' },
  { value: CompletionStatus.FINISHED, label: 'Finished' }
];

  // Mock de usuários
  users = [
    { id: 1, name: 'lucy' },
    { id: 2, name: 'jann' },
    { id: 3, name: 'jann2' },
    { id: 4, name: 'keronic' },
    { id: 5, name: 'pedro' },
  ];

  constructor(private fb: FormBuilder, private taskService: TaskService) {
    this.taskForm = this.fb.group({
      name: ['', Validators.required],
      description: [''],
      priority: ['LOW', Validators.required],
      completionStatus: ['NOT_STARTED'],
      rewardPoints: [0],
      responsible: [null, Validators.required]
    });
  }

  addUniqueTask() {
    if (this.taskForm.invalid) {
      console.error('Formulário inválido');
      return;
    }

    const formValue = this.taskForm.value;

    const taskToSend: Task = {
      name: formValue.name,
      description: formValue.description,
      priority: formValue.priority,
      completionStatus: formValue.completionStatus,
      rewardPoints: formValue.rewardPoints,
      responsible: { id: formValue.responsible } // Envia só o ID
    };

    this.taskService.addTask(taskToSend).subscribe({
      next: () => console.log('Task adicionada com sucesso!'),
      error: err => console.error('Erro ao adicionar task', err)
    });
  }
}
