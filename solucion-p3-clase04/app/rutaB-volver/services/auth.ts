import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { tap } from 'rxjs';
import { LoginRespuesta, Usuario } from '../models/auth';

@Injectable({ providedIn: 'root' })
export class Auth {
  private http = inject(HttpClient);
  private router = inject(Router);
  private url = 'http://localhost:5205/auth';

  usuario = signal<Usuario | null>(JSON.parse(localStorage.getItem('usuario') ?? 'null'));

  login(correo: string, password: string) {
    return this.http
      .post<LoginRespuesta>(this.url + '/login', { correo, password })
      .pipe(tap(r => this.guardar(r)));
  }

  private guardar(r: LoginRespuesta) {
    localStorage.setItem('token', r.token);
    localStorage.setItem('expira', r.expira);
    localStorage.setItem('usuario', JSON.stringify(r.usuario));
    this.usuario.set(r.usuario);
  }

  token() {
    return localStorage.getItem('token');
  }

  estaLogueado() {
    const expira = localStorage.getItem('expira');
    return !!this.token() && !!expira && new Date(expira) > new Date();
  }

  // NUEVO: solo borra la sesión (lo usa el guard)
  limpiar() {
    localStorage.removeItem('token');
    localStorage.removeItem('expira');
    localStorage.removeItem('usuario');
    this.usuario.set(null);
  }

  // Botón "Cerrar sesión": borra y lleva al login
  salir() {
    this.limpiar();
    this.router.navigate(['/login']);
  }

  tieneRol(...roles: string[]) {
    const u = this.usuario();
    return !!u && roles.includes(u.rol);
  }
}
