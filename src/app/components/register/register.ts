import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-register',
  standalone: false,
  templateUrl: './register.html',
  styleUrls: ['./register.scss']
})
export class RegisterComponent {
  nombre: string = '';
  email: string = '';
  password: string = '';
  error: string = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  registrar(): void {
    if (!this.nombre || !this.email || !this.password) {
      this.error = 'Completá todos los campos.';
      return;
    }
    if (this.authService.registrar(this.nombre, this.email, this.password)) {
      this.authService.login(this.email, this.password);
      this.router.navigate(['/eventos']);
    } else {
      this.error = 'Ya existe una cuenta con ese email.';
    }
  }

  irALogin(): void {
    this.router.navigate(['/login']);
  }
}