import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AsignacionesRoutingModule } from './asignaciones-routing.module';
import { AsignacionesPageComponent } from './pages/asignaciones-page/asignaciones-page.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { MatNativeDateModule, MatOptionModule } from '@angular/material/core';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';

@NgModule({
  declarations: [
    AsignacionesPageComponent
  ],
  imports: [
    CommonModule,
    AsignacionesRoutingModule,
    FormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatTableModule,
    MatOptionModule,
    MatSelectModule,
    ReactiveFormsModule,
    MatNativeDateModule,
    MatDatepickerModule
  ]
})
export class AsignacionesModule { }
