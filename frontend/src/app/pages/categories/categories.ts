import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Category, MOVEMENT_TYPES, MovementType } from '../../models/models';
import { CategoryService } from '../../services/api';
import { errorMessage } from '../../shared/errors';
import { notBlank } from '../../shared/validators';

@Component({
  selector: 'app-categories',
  imports: [ReactiveFormsModule],
  template: `
    <h1>Categorías</h1>
    @if (error()) { <p class="alert" role="alert">{{ error() }}</p> }

    <form class="panel" [formGroup]="form" (ngSubmit)="save()">
      <h2>{{ editingId() === null ? 'Nueva categoría' : 'Editar categoría' }}</h2>
      <div class="fields">
        <label>Nombre <input formControlName="name" maxlength="80">
          @if (form.controls.name.touched && form.controls.name.invalid) {
            <small class="negative">Escribe un nombre.</small>
          }
        </label>
        <label>Tipo
          <select formControlName="type">
            <option value="EXPENSE">Gasto</option><option value="INCOME">Ingreso</option>
          </select>
        </label>
      </div>
      <button class="primary" [disabled]="saving()">Guardar categoría</button>
      @if (editingId() !== null) { <button type="button" (click)="reset()">Cancelar</button> }
    </form>

    <div class="panel table">
      <table>
        <thead><tr><th>Nombre</th><th>Tipo</th><th></th></tr></thead>
        <tbody>
          @for (c of items(); track c.id) {
            <tr>
              <td>{{ c.name }}</td>
              <td [class]="c.type === 'INCOME' ? 'positive' : 'negative'">{{ types[c.type] }}</td>
              <td class="actions">
                <button type="button" (click)="edit(c)">Editar</button>
                <button type="button" (click)="remove(c)">Eliminar</button>
              </td>
            </tr>
          } @empty { <tr><td colspan="3">No hay categorías todavía.</td></tr> }
        </tbody>
      </table>
    </div>`,
})
export class Categories {
  private readonly service = inject(CategoryService);
  protected readonly types = MOVEMENT_TYPES;
  protected readonly items = signal<Category[]>([]);
  protected readonly editingId = signal<number | null>(null);
  protected readonly error = signal('');
  protected readonly saving = signal(false);
  protected readonly form = inject(FormBuilder).group({
    name: ['', notBlank],
    type: ['EXPENSE' as MovementType, Validators.required],
  });

  private readonly fail = (e: HttpErrorResponse) => {
    this.saving.set(false);
    this.error.set(errorMessage(e));
  };

  constructor() { this.load(); }

  private load() {
    this.service.list().subscribe({ next: list => this.items.set(list), error: this.fail });
  }

  edit(c: Category) {
    this.editingId.set(c.id);
    this.form.reset(c);
  }

  reset() {
    this.editingId.set(null);
    this.form.reset({ name: '', type: 'EXPENSE' });
  }

  save() {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;
    const v = this.form.getRawValue();
    this.error.set('');
    this.saving.set(true);
    this.service.save(this.editingId(), { name: v.name!, type: v.type! })
      .subscribe({ next: () => { this.saving.set(false); this.reset(); this.load(); }, error: this.fail });
  }

  remove(c: Category) {
    if (!confirm(`¿Eliminar la categoría "${c.name}"?`)) return;
    this.error.set('');
    this.service.delete(c.id).subscribe({
      next: () => { if (this.editingId() === c.id) this.reset(); this.load(); },
      error: this.fail,
    });
  }
}
