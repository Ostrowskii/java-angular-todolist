import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatSelectModule } from '@angular/material/select';

import { BubbleIcon } from './bubble-icon/bubble-icon';
import { BubbleButton } from './bubble-button/bubble-button';
import { BottonNavBar } from './botton-nav-bar/botton-nav-bar';

@NgModule({
  declarations: [

    BubbleIcon,
    BubbleButton,
    BottonNavBar
  ],
  imports: [
    CommonModule, MatFormFieldModule, MatInputModule, FormsModule, MatButtonModule, MatIconModule,
    ReactiveFormsModule, MatSelectModule
 
  ],
  exports:[
    BubbleIcon,
    BubbleButton
  ]

})
export class SharedModule { }
