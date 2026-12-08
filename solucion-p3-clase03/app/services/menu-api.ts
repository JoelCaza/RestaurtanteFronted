import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Plato } from '../models/plato';

@Injectable({ providedIn: 'root' })
export class MenuApi {
  private http = inject(HttpClient);
  private url = 'http://localhost:5205/platos';

  platos() { return this.http.get<Plato[]>(this.url); }
  listar() { return this.http.get<Plato[]>(this.url); }
  obtener(id: number) { return this.http.get<Plato>(`${this.url}/${id}`); }

  // Solo Administrador: el interceptor pone el token
  crear(p: Omit<Plato, 'id'>) { return this.http.post<Plato>(this.url, p); }
  actualizar(id: number, p: Omit<Plato, 'id'>) { return this.http.put<Plato>(`${this.url}/${id}`, p); }
  eliminar(id: number) { return this.http.delete<void>(`${this.url}/${id}`); }

  // Un mensaje claro para cada código que puede responder la API
  mensajesDeError(e: HttpErrorResponse): string {
    switch (e.status) {
      case 0:   return 'No hay conexión con la API. ¿Está corriendo?';
      case 400: return e.error?.mensaje || 'Datos no válidos.';
      case 401: return 'Tu sesión venció. Inicia sesión otra vez.';
      case 403: return 'Tu rol no puede hacer esta acción.';
      case 404: return 'El plato no existe.';
      default:  return `Error inesperado (${e.status}).`;
    }
  }
}
