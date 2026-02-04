import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AsignacionesPageComponent } from './pages/asignaciones-page/asignaciones-page.component';

const routes: Routes = [{
    path: '',
    component: AsignacionesPageComponent
  }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AsignacionesRoutingModule { }
