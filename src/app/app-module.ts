import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { AppRoutingModule } from './app-routing-module';

import { AppComponent } from './app';
import { EventListComponent } from './components/event-list/event-list.component';
import { FavoritesComponent } from './components/favorites/favorites';
import { ReservasComponent } from './components/reservas/reservas';
import { EventCardComponent } from './components/event-card/event-card';
import { NavbarComponent } from './components/navbar/navbar';
import { LoginComponent } from './components/login/login';
import { RegisterComponent } from './components/register/register';
import { CrearEventoComponent } from './components/crear-evento/crear-evento';
import { NovedadesComponent } from './components/novedades/novedades';

@NgModule({
  declarations: [
    AppComponent,
    FavoritesComponent,
    ReservasComponent,
    EventCardComponent,
    NavbarComponent,
    LoginComponent,
    RegisterComponent,
    EventListComponent,
    CrearEventoComponent,
    NovedadesComponent
  ],
  imports: [
    BrowserModule,
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    AppRoutingModule,
  ],
  providers: [
    provideHttpClient(withFetch())
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }