import { Component, computed, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { MenuApi } from '../services/menu-api';
import { Plato } from '../models/plato';
import { TarjetaPlato } from '../componentes/tarjeta-plato/tarjeta-plato';

@Component({
  selector: 'app-carta-p',
  imports: [RouterLink, CurrencyPipe, TarjetaPlato],
  styleUrl: './carta-p.css',
  templateUrl: './carta-p.html',
})
export class CartaP {
  private api = inject(MenuApi);

  platos = toSignal(this.api.platos(), { initialValue: [] });

  // NUEVO · el pedido vive en el padre
  pedido = signal<Plato[]>([]);
  total = computed(() => this.pedido().reduce((suma, p) => suma + p.precio, 0));

  agregarAlPedido(p: Plato) {
    this.pedido.update(lista => [...lista, p]);
  }
}
