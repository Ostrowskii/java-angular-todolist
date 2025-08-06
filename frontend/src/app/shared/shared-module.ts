import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { Navbar } from './navbar/navbar';
import { DarkPurpleIcon } from './dark-purple-icon/dark-purple-icon';
import { LightPurpleIcon } from './light-purple-icon/light-purple-icon';


import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatSelectModule } from '@angular/material/select';

@NgModule({
  declarations: [

    Navbar,
    DarkPurpleIcon,
    LightPurpleIcon
  ],
  imports: [
    CommonModule, MatFormFieldModule, MatInputModule, FormsModule, MatButtonModule, MatIconModule,
    ReactiveFormsModule, MatSelectModule
 
  ],
  exports:[
    Navbar,
    DarkPurpleIcon,
    LightPurpleIcon
  ]

})
export class SharedModule { }
