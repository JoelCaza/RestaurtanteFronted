import { Routes } from '@angular/router';
import { CartaP } from './carta-p/carta-p';
import { Inicio } from './inicio';
import { Pedido } from './pedido/pedido';
import { Login } from './paginas/login/login';
import { SinPermiso } from './paginas/sin-permiso/sin-permiso';
import { PlatoForm } from './pages/plato-form/plato-form';
import { PlatoLista } from './pages/plato-lista/plato-lista';
import { authGuard } from './auth.guard';
import { rolGuard } from './rolguard';

// Los dos guards van JUNTOS en el mismo arreglo: primero ¿quién eres?, luego ¿qué puedes?
const SoloAdmin = {
  canActivate: [authGuard, rolGuard],
  data: { roles: ['Administrador'] },
};

export const routes: Routes = [
  { path: '', component: Inicio },
  { path: 'carta', component: CartaP },
  { path: 'pedido', component: Pedido },
  { path: 'login', component: Login },
  { path: 'sin-permiso', component: SinPermiso },

  // Panel del administrador (sin volver a escribir canActivate: eso pisaba al rolGuard)
  { path: 'admin/platos', component: PlatoLista, ...SoloAdmin },
  { path: 'admin/platos/nuevo', component: PlatoForm, ...SoloAdmin }, // antes de :id
  { path: 'admin/platos/:id', component: PlatoForm, ...SoloAdmin },

  { path: '**', redirectTo: '' }, // siempre al final
];
