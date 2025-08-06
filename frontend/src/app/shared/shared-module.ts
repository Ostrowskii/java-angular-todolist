import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { Navbar } from './navbar/navbar';
import { DarkPurpleIcon } from './dark-purple-icon/dark-purple-icon';

import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatSelectModule } from '@angular/material/select';
import { BubbleIcon } from './bubble-icon';

@NgModule({
  declarations: [

    Navbar,
    DarkPurpleIcon,
    BubbleIcon
  ],
  imports: [
    CommonModule, MatFormFieldModule, MatInputModule, FormsModule, MatButtonModule, MatIconModule,
    ReactiveFormsModule, MatSelectModule
 
  ],
  exports:[
    Navbar,
    BubbleIcon
  ]

})
export class SharedModule { }
