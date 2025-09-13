import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { TaskService, Task, Priority, CompletionStatus } from '../../../../services/task.service';
import { User, UserService } from '../../../../services/user.service';

@Component({
  selector: 'app-task-form',
  standalone: false,
  templateUrl: './task-form.html',
  styleUrls: ['./task-form.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TaskForm implements OnInit {
  taskForm: FormGroup;

  priorities: Priority[] = [Priority.LOW, Priority.MEDIUM, Priority.HIGH];

  statuses = [
    { value: CompletionStatus.NOT_STARTED, label: 'Not Started' },
    { value: CompletionStatus.ON_GOING, label: 'In Progress' },
    { value: CompletionStatus.FINISHED, label: 'Finished' }
  ];

  users: User[] = [];

  constructor(
    private fb: FormBuilder,
    private taskService: TaskService,
    private userService: UserService,
    private cdr: ChangeDetectorRef
  ) {
    this.taskForm = this.fb.group({
      name: ['', Validators.required],
      description: [''],
      priority: [Priority.LOW, Validators.required],
      completionStatus: [CompletionStatus.NOT_STARTED, Validators.required],
      rewardPoints: [0],
      responsible: [null, Validators.required]
    });
  }

  ngOnInit(): void {
    this.userService.getUsers().subscribe({
      next: (data: User[]) => {
        this.users = data;
        this.cdr.markForCheck();
      },
      error: err => console.error('Erro ao carregar usuários', err)
    });
  }

  addUniqueTask(): void {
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
      responsible: { id: formValue.responsible }
    };

    this.taskService.addTask(taskToSend).subscribe({
      next: () => {
        console.log('Task adicionada com sucesso!');
        this.taskForm.reset({
          name: '',
          description: '',
          priority: Priority.LOW,
          completionStatus: CompletionStatus.NOT_STARTED,
          rewardPoints: 0,
          responsible: null
        });
        this.cdr.markForCheck();
      },
      error: err => console.error('Erro ao adicionar task', err)
    });
  }
}
