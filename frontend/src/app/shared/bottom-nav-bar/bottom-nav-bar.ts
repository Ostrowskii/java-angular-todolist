import { Component, inject } from '@angular/core';

//modules
import {MatDialog} from '@angular/material/dialog';

//my components
import { TaskForm } from '../../modules/todo/components/task-form/task-form';



@Component({
  selector: 'app-bottom-nav-bar',
  standalone: false,
  templateUrl: './bottom-nav-bar.html',
  styleUrl: './bottom-nav-bar.scss'
})
export class BottomNavBar {


  readonly dialog = inject(MatDialog);

  openDialog() {
    const dialogRef = this.dialog.open(TaskForm);

    dialogRef.afterClosed().subscribe((result: any) => {
      console.log(`Dialog result: ${result}`);
    });
  }
}
