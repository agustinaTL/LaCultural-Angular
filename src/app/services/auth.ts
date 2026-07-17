import { Injectable, PLATFORM_ID, Inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

export interface Usuario {
  nombre: string;
  email: string;
  password: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {

  private usuarioActual: Usuario | null = null;
  private isBrowser: boolean;

  constructor(@Inject(PLATFORM_ID) platformId: string) {  // ← era Object
    this.isBrowser = isPlatformBrowser(platformId);
  }

  private getUsuarios(): Usuario[] {
    if (!this.isBrowser) return [];
    const data = localStorage.getItem('usuarios');
    return data ? JSON.parse(data) : [];
  }

  private guardarUsuarios(usuarios: Usuario[]): void {
    if (!this.isBrowser) return;
    localStorage.setItem('usuarios', JSON.stringify(usuarios));
  }

  registrar(nombre: string, email: string, password: string): boolean {
    const usuarios = this.getUsuarios();
    if (usuarios.find(u => u.email === email)) return false;
    usuarios.push({ nombre, email, password });
    this.guardarUsuarios(usuarios);
    return true;
  }

  login(email: string, password: string): boolean {
    const usuarios = this.getUsuarios();
    const usuario = usuarios.find(u => u.email === email && u.password === password);
    if (usuario) {
      this.usuarioActual = usuario;
      if (this.isBrowser) localStorage.setItem('usuarioActual', JSON.stringify(usuario));
      return true;
    }
    return false;
  }

  logout(): void {
    this.usuarioActual = null;
    if (this.isBrowser) localStorage.removeItem('usuarioActual');
  }

  estaLogueado(): boolean {
    if (this.usuarioActual) return true;
    if (!this.isBrowser) return false;
    const data = localStorage.getItem('usuarioActual');
    if (data) {
      this.usuarioActual = JSON.parse(data);
      return true;
    }
    return false;
  }

  getNombre(): string {
    return this.usuarioActual?.nombre ?? '';
  }
}