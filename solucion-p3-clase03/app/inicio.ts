import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Auth } from './services/auth';

@Component({
  selector: 'app-inicio',
  imports: [RouterLink],
  template: `
    <h1>Restaurante ITQ</h1>

    @if (auth.usuario(); as u) {
      <p>Hola, {{ u.nombre }} · <b>{{ u.rol }}</b></p>
    } @else {
      <p>Bienvenido. El personal inicia sesión para administrar.</p>
    }

    <nav>
      <button type="button" routerLink="/carta">Ver carta</button>
      <button type="button" routerLink="/pedido">Ver pedido</button>

      @if (auth.tieneRol('Administrador')) {
        <button type="button" routerLink="/admin/platos">Administrar platos</button>
      }

      @if (auth.usuario()) {
        <button type="button" (click)="auth.salir()">Cerrar sesión</button>
      } @else {
        <button type="button" routerLink="/login">Iniciar sesión</button>
      }
    </nav>
  `,
})
export class Inicio {
  auth = inject(Auth); // público: el template lo usa
}
