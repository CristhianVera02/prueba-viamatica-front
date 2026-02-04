import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SalacineRoutingModule } from './salacine-routing.module';
import { SalacinePageComponent } from './pages/salacine-page/salacine-page.component';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { MatOptionModule } from '@angular/material/core';
import { MatSelectModule } from '@angular/material/select';

@NgModule({
  declarations: [
    SalacinePageComponent
  ],
  imports: [
    CommonModule,
    SalacineRoutingModule,
    FormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatTableModule,
    MatOptionModule,
    MatSelectModule
  ]
})
export class SalacineModule { }
