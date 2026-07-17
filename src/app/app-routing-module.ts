import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { LoginComponent } from './components/login/login';
import { RegisterComponent } from './components/register/register';
import { EventListComponent } from './components/event-list/event-list.component';
import { FavoritesComponent } from './components/favorites/favorites';
import { ReservasComponent } from './components/reservas/reservas';
import { CrearEventoComponent } from './components/crear-evento/crear-evento';
import { NovedadesComponent } from './components/novedades/novedades';

const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'eventos', component: EventListComponent },
  { path: 'favoritos', component: FavoritesComponent },
  { path: 'reservas', component: ReservasComponent },
  { path: 'crear-evento', component: CrearEventoComponent },
  { path: 'novedades', component: NovedadesComponent },
  { path: '**', redirectTo: 'login' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }