import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { NuevoPedido, PedidoDto } from '../models/pedido';

@Injectable({ providedIn: 'root' })
export class PedidoApi {
  private http = inject(HttpClient);
  private url = 'http://restauranteitq.runasp.net/pedidos';

  // Cliente desde la mesa: sin token
  enviar(pedido: NuevoPedido) {
    return this.http.post<PedidoDto>(this.url, pedido);
  }

  // Personal (Administrador, Mesero, Cocina): el interceptor pone el token
  activos() {
    return this.http.get<PedidoDto[]>(`${this.url}/activos`);
  }

  avanzar(id: number) {
    return this.http.patch<PedidoDto>(`${this.url}/${id}/avanzar`, {});
  }

  mensajeDeError(e: HttpErrorResponse): string {
    if (e.status === 0) return 'La API no responde. ¿Está encendida en el puerto 5205?';
    if (e.status === 403) return 'Tu rol no puede hacer esto.';
    if (e.status === 401) return 'Tu sesión expiró. Inicia sesión nuevamente.';

    const body = e.error;
    if (typeof body === 'string' && body.trim()) return body;
    if (body?.mensaje) return body.mensaje;
    if (body?.detail) return body.detail;
    if (body?.title) return body.title;
    if (body?.errors) {
      const messages = Object.values(body.errors)
        .flatMap(value => Array.isArray(value) ? value : [value])
        .filter((value): value is string => typeof value === 'string');
      if (messages.length) return messages.join(' ');
    }

    return `Error inesperado (${e.status}).`;
  }
}