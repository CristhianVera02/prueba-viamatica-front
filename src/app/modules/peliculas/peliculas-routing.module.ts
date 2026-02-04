import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PeliculasPageComponent } from './pages/peliculas-page/peliculas-page.component';

const routes: Routes = [{
    path: '',
    component: PeliculasPageComponent
  }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PeliculasRoutingModule { }
