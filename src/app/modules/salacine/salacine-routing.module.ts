import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SalacinePageComponent } from './pages/salacine-page/salacine-page.component';

const routes: Routes = [{
    path: '',
    component: SalacinePageComponent
  }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SalacineRoutingModule { }
