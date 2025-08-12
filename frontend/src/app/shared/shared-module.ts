import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

//modules
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatSelectModule } from '@angular/material/select';
import { MatDialogModule} from '@angular/material/dialog';

//my components
import { BubbleIcon } from './bubble-icon/bubble-icon';
import { BubbleButton } from './bubble-button/bubble-button';
import { BottomNavBar } from './bottom-nav-bar/bottom-nav-bar';

@NgModule({
  declarations: [

    BubbleIcon,
    BubbleButton,
    BottomNavBar
  ],
  imports: [
    CommonModule, MatFormFieldModule, MatInputModule, FormsModule, MatButtonModule, MatIconModule,
    ReactiveFormsModule, MatSelectModule, MatDialogModule
 
  ],
  exports:[
    BubbleIcon,
    BubbleButton,
    BottomNavBar
  ]

})
export class SharedModule { }
