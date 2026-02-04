import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './core/guards/auth.guard';
import { AsignacionesModule } from './modules/asignaciones/asignaciones.module';

const routes: Routes = [{ path: '', redirectTo: 'login', pathMatch: 'full' },

  {
    path: '',
    loadChildren: () =>
      import('./modules/auth/auth.module').then(m => m.AuthModule)
  },
  {
    path: 'dashboard',
    canActivate: [AuthGuard],
    loadChildren: () =>
      import('./modules/dashboard/dashboard.module').then(m => m.DashboardModule)
  },
  {
    path: 'peliculas',
    loadChildren: () => import('./modules/peliculas/peliculas.module').then(m => m.PeliculasModule)
  },
  {
    path: 'salas',
    loadChildren: () => import('./modules/salacine/salacine.module').then(m => m.SalacineModule)
  },
  {
    path: 'asignaciones',
    loadChildren: () => import('./modules/asignaciones/asignaciones.module').then(m => m.AsignacionesModule)
  }];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
