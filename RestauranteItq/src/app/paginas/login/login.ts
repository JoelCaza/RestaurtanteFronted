import { Component,inject,signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Auth } from '../../services/auth';
import { Router } from '@angular/router';

@Component({
  imports: [FormsModule],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
   private auth = inject(Auth);

  private router = inject(Router);

 

  correo = '';

  password = '';

  error = signal('');

  cargando = signal(false);

 

  entrar() {

    this.error.set('');

    this.cargando.set(true);

    this.auth.login(this.correo, this.password).subscribe({

      next: () => this.router.navigate(['/']),

      error: () => {

        this.error.set('Correo o contraseña incorrectos.');

        this.cargando.set(false);

      },

    });

  }
}
