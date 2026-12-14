import { Component, inject, signal } from '@angular/core';
import { FormBuilder, Validators, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MenuApi } from '../../services/menu-api';
import { HttpErrorResponse } from '@angular/common/http';
import { Plato } from '../../models/plato';
import { CommonModule } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  imports: [ReactiveFormsModule, CommonModule,RouterLink],
  selector: 'app-plato-form',
  styleUrl: './plato-form.css',
  templateUrl: './plato-form.html',
})
export class PlatoForm {

  private fb = inject(FormBuilder);
  private platos = inject(MenuApi);
  private router = inject(Router);


  // null = crear · número = editar (viene de /admin/platos/:id)
  id: number | null =
    Number(inject(ActivatedRoute).snapshot.paramMap.get('id')) || null;
  error = signal('');
  guardando = signal(false);

  form: FormGroup<{
    nombre: any;
    descripcion: any;
    precio: any;
    categoriaId: any;
  }> = this.fb.nonNullable.group({
    nombre: ['', [Validators.required, Validators.maxLength(100)]],
    descripcion: ['', [Validators.maxLength(250)]],
    precio: [0, [Validators.required, Validators.min(0.01)]],
    categoriaId: [1, [Validators.required, Validators.min(1)]],

  });
  constructor() {

  if (this.id) {

    // Editar: se llena el formulario con lo que hay en la API

    this.platos.obtener(this.id).subscribe({

      next: p => this.form.patchValue(p),

      error: e => this.error.set(this.platos.mensajesDeError(e))

    });

  }

}

 

  guardar() {

  if (this.form.invalid) {

    this.form.markAllAsTouched();   // muestra todos los errores

    return;

  }

  this.guardando.set(true);

  this.error.set('');

  const datos = this.form.getRawValue() as Omit<Plato, 'id'>;

  const peticion = this.id

    ? this.platos.actualizar(this.id, datos)

    : this.platos.crear(datos);

 

  peticion.subscribe({

    next: () => this.router.navigate(['/admin/platos']),

    error: (e: HttpErrorResponse) => {   // 400: la API tiene la última palabra

      this.error.set(this.platos.mensajesDeError(e));

      this.guardando.set(false);

    }

  });
  }
}