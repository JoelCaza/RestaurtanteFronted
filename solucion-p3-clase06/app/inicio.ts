import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Auth } from './services/auth';
import { Carrito } from './services/carrito';

@Component({
  selector: 'app-inicio',
  imports: [RouterLink],
  template: `
    
    
    <H1 >Bienvenido {{Auth.usuario()?.nombre}}</H1>
    
    <p>Tu carrito tiene @for (i of carrito.items(); track i.plato.id) { {{ i.plato.nombre }} }</p>
    <button type="button" routerLink="/admin/platos/nuevo">Nuevo plato</button>
    <button type="button" routerLink="/admin/platos">Administrar platos</button>
    <button type="button" routerLink="/panel">Pedidos en curso</button>
    <button  (click)="cerrarSesion()">Cerrar sesión</button>
    <button type="button" routerLink="/carta">Ver carta</button>
    <button type="button" routerLink="/pedido">Ver pedido</button>
    <button type="button" routerLink="/login">Iniciar sesión</button>
  `,
})
export class Inicio {
  Auth = inject(Auth);
  carrito = inject(Carrito);

  cerrarSesion() {
    this.Auth.salir();
  }

}
