import { Component, computed, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { interval } from 'rxjs';
import { Auth } from '../../services/auth';
import { PedidoApi } from '../../services/pedido-api';
import { PedidoDto } from '../../models/pedido';

// La misma tabla Flujo de PedidoServicio (C#): desde cada estado, qué botón y quién lo pulsa
const SIGUIENTE: Record<string, { accion: string; rol: string }> = {
  Pendiente: { accion: 'Confirmar', rol: 'Mesero' },
  Confirmado: { accion: 'Preparar', rol: 'Cocina' },
  EnPreparacion: { accion: 'Marcar listo', rol: 'Cocina' },
  Listo: { accion: 'Entregar', rol: 'Mesero' },
};

@Component({
  imports: [CurrencyPipe, RouterLink],
  selector: 'app-panel-pedidos',
  styleUrl: './panel-pedidos.css',
  templateUrl: './panel-pedidos.html',
})
export class PanelPedidos {
  private api = inject(PedidoApi);
  auth = inject(Auth);

  pedidos = signal<PedidoDto[]>([]);
  error = signal('');
  cargando = signal(true);

  // Una columna por estado (Entregado ya no está en /activos)
  columnas = computed(() =>
    ['Pendiente', 'Confirmado', 'EnPreparacion', 'Listo'].map(estado => ({
      estado,
      pedidos: this.pedidos().filter(p => p.estado === estado),
    }))
  );

  constructor() {
    this.cargar();
    // Cada 10 s pregunta si hay pedidos nuevos; se detiene al salir de la página
    interval(10000).pipe(takeUntilDestroyed()).subscribe(() => this.cargar());
  }

  cargar() {
    this.api.activos().subscribe({
      next: lista => {
        this.pedidos.set(lista);
        this.cargando.set(false);
      },
      error: (e: HttpErrorResponse) => {
        this.error.set(this.api.mensajeDeError(e));
        this.cargando.set(false);
      },
    });
  }

  paso(p: PedidoDto) {
    return SIGUIENTE[p.estado];
  }

  // Solo mostramos el botón a quien le toca. La API vuelve a revisarlo con el token.
  meToca(p: PedidoDto) {
    const s = this.paso(p);
    return !!s && !!this.auth.tieneRol(s.rol);
  }

  avanzar(p: PedidoDto) {
    this.error.set('');
    this.api.avanzar(p.id).subscribe({
      next: actualizado =>
        this.pedidos.update(lista =>
          lista
            .map(x => (x.id === actualizado.id ? actualizado : x))
            .filter(x => x.estado !== 'Entregado') // entregado: sale del panel
        ),
      error: (e: HttpErrorResponse) => this.error.set(this.api.mensajeDeError(e)), // 409: no es tu turno
    });
  }
}
