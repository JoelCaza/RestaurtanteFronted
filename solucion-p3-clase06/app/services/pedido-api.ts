import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { NuevoPedido, PedidoDto } from '../models/pedido';

@Injectable({ providedIn: 'root' })
export class PedidoApi {
  private http = inject(HttpClient);
  private url = 'http://localhost:5205/pedidos';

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
    // 400, 404 y 409: la API manda el motivo en { mensaje }
    return e.error?.mensaje ?? `Error inesperado (${e.status}).`;
  }
}
