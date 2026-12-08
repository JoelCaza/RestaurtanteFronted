import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Auth } from './services/auth';

export const authGuard: CanActivateFn = (route, state) => {
  const auth = inject(Auth);
  const router = inject(Router);

  if (auth.estaLogueado()) {
    return true;
  }
  auth.limpiar(); // borra un token vencido SIN navegar (salir() ya navega a /login)
  // state.url es la página que pedía: la mandamos en la URL del login
  return router.createUrlTree(['/login'], { queryParams: { volver: state.url } });
};
