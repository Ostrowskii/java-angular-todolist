import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatSelectModule } from '@angular/material/select';

import { Navbar } from './navbar/navbar';
import { BubbleIcon } from './bubble-icon/bubble-icon';
import { BubbleButton } from './bubble-button/bubble-button';

@NgModule({
  declarations: [

    Navbar,
    BubbleIcon,
    BubbleButton
  ],
  imports: [
    CommonModule, MatFormFieldModule, MatInputModule, FormsModule, MatButtonModule, MatIconModule,
    ReactiveFormsModule, MatSelectModule
 
  ],
  exports:[
    Navbar,
    BubbleIcon,
    BubbleButton
  ]

})
export class SharedModule { }
