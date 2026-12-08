import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Auth } from '../../services/auth';

@Component({
  imports: [FormsModule],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  private auth = inject(Auth);
  private router = inject(Router);

  // /login?volver=/admin/platos  →  '/admin/platos'   ·   /login  →  '/'
  private volver = inject(ActivatedRoute).snapshot.queryParamMap.get('volver') ?? '/';

  correo = '';
  password = '';
  error = signal('');
  cargando = signal(false);

  entrar() {
    this.error.set('');
    this.cargando.set(true);
    this.auth.login(this.correo, this.password).subscribe({
      next: () => this.router.navigateByUrl(this.volver),
      error: () => {
        this.error.set('Correo o contraseña incorrectos.');
        this.cargando.set(false);
      },
    });
  }
}
