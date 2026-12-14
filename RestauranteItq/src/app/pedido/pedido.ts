import { Component, inject, signal } from '@angular/core';
import { Carrito } from '../services/carrito';
import { RouterLink } from '@angular/router';
import { CurrencyPipe } from '@angular/common';
import { PedidoApi } from '../services/pedido';
import { NuevoPedido, PedidoDto } from '../models/pedido';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  imports: [CurrencyPipe, RouterLink],
  selector: 'app-pedido',
  styleUrl: './pedido.css',
  templateUrl: './pedido.html',
})
export class Pedido {
  carrito = inject(Carrito); // el MISMO carrito que llenó la carta
  private api = inject(PedidoApi);

  observacion = signal('');
  enviando = signal(false);
  error = signal('');
  confirmado = signal<PedidoDto | null>(null); // lo que respondió la API

  enviar() {
    const mesa = this.carrito.mesa();
    if (!mesa) {
      this.error.set('Escanea el QR de tu mesa para enviar el pedido.');
      return;
    }
    if (this.carrito.items().length === 0) {
      this.error.set('Agrega al menos un plato antes de enviar el pedido.');
      return;
    }

    const items = this.carrito.items()
      .filter(i => i.plato.id > 0 && Number.isInteger(i.cantidad) && i.cantidad > 0)
      .map(i => ({ platoId: i.plato.id, cantidad: i.cantidad }));

    if (items.length === 0) {
      this.error.set('El pedido contiene platos o cantidades inválidas.');
      return;
    }

    // Del carrito al JSON que espera la API: solo id y cantidad (el precio lo pone la API)
    const nuevo: NuevoPedido = {
      mesaNumero: mesa,
      observacion: this.observacion().trim() || null,
      items,
    };
    this.enviando.set(true);
    this.error.set('');   
    this.api.enviar(nuevo).subscribe({
      next: p => {
        // 201 Created: la cocina ya lo tiene
        this.confirmado.set(p);
        this.carrito.vaciar();
        this.observacion.set('');
        this.enviando.set(false);
      },
      error: (e: HttpErrorResponse) => {
        // 400 / 404: el carrito NO se vacía, el cliente puede corregir y reintentar
        this.error.set(this.api.mensajeDeError(e));
        this.enviando.set(false);
      },
    });
  }
}