import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import {MatDialog, MatDialogModule} from '@angular/material/dialog';
import {MatButtonModule} from '@angular/material/button';
import { TodoModule } from '../../todo-module';
import { MatIcon } from '@angular/material/icon';
//my components
import { TaskForm } from '../../components/task-form/task-form';
// import { TaskRow } from '../../components/task-row/task-row';

@Component({
  selector: 'app-todo-list-page',
  templateUrl: './todo-list-page.html',
  imports: [MatButtonModule, MatDialogModule, TodoModule, MatIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  
  styleUrl: './todo-list-page.scss'
})
export class TodoListPage {
readonly dialog = inject(MatDialog);

  openDialog() {
    const dialogRef = this.dialog.open(TaskForm);

    dialogRef.afterClosed().subscribe((result: any) => {
      console.log(`Dialog result: ${result}`);
    });
  }

}
