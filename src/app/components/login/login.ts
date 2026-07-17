import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.html',
  styleUrls: ['./login.scss']
})
export class LoginComponent {
  email: string = '';
  password: string = '';
  error: string = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  login(): void {
    if (this.authService.login(this.email, this.password)) {
      this.router.navigate(['/eventos']);
    } else {
      this.error = 'Email o contraseña incorrectos.';
    }
  }

  irARegistro(): void {
    this.router.navigate(['/register']);
  }
}