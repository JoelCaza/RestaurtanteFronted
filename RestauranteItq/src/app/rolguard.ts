import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Auth } from './services/auth';


export const rolGuard: CanActivateFn = (route) => {

  const auth = inject(Auth);

  const router = inject(Router);

  // Los roles permitidos se escriben en la ruta: data: { roles: [...] }

  const roles = route.data['roles'] as string[];

  if (auth.tieneRol(...roles)) {
    return true;
  }
  return router.createUrlTree(['/sin-permiso']);

};