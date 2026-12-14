import { Component, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { Carrito } from '../services/carrito';
import { PedidoApi } from '../services/pedido-api';
import { NuevoPedido, PedidoDto } from '../models/pedido';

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

    // Del carrito al JSON que espera la API: solo id y cantidad (el precio lo pone la API)
    const nuevo: NuevoPedido = {
      mesaNumero: mesa,
      observacion: this.observacion().trim() || null,
      items: this.carrito.items().map(i => ({ platoId: i.plato.id, cantidad: i.cantidad })),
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
