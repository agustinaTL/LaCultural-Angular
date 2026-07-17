import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth';
import { EventosService } from '../../services/eventos';

@Component({
  selector: 'app-navbar',
  standalone: false,
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.scss']
})
export class NavbarComponent {
  constructor(
    public authService: AuthService,
    public eventosService: EventosService,
    private router: Router
  ) {}

  get cantidadNuevosEventos(): number {
    return this.eventosService.getCantidadEventosNuevos();
  }

  abrirNovedades(): void {
    this.eventosService.marcarEventosComoVistos();
    this.router.navigate(['/novedades']);
  }

  salir(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}