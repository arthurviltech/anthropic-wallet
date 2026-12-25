import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Account, ACCOUNT_TYPES, AccountType } from '../../models/models';
import { AccountService } from '../../services/api';
import { errorMessage } from '../../shared/errors';
import { MoneyPipe } from '../../shared/money.pipe';
import { notBlank, twoDecimals } from '../../shared/validators';

@Component({
  selector: 'app-accounts',
  imports: [ReactiveFormsModule, MoneyPipe],
  template: `
    <h1>Cuentas</h1>
    @if (error()) { <p class="alert" role="alert">{{ error() }}</p> }

    <form class="panel" [formGroup]="form" (ngSubmit)="save()">
      <h2>{{ editingId() === null ? 'Nueva cuenta' : 'Editar cuenta' }}</h2>
      <div class="fields">
        <label>Nombre <input formControlName="name" maxlength="80">
          @if (invalid('name')) { <small class="negative">Escribe un nombre.</small> }
        </label>
        <label>Tipo
          <select formControlName="type">
            @for (t of typeKeys; track t) { <option [value]="t">{{ types[t] }}</option> }
          </select>
        </label>
        <label>Saldo inicial <input type="number" step="0.01" formControlName="initialBalance">
          @if (invalid('initialBalance')) { <small class="negative">Indica un número con hasta 2 decimales.</small> }
        </label>
      </div>
      <button class="primary" [disabled]="saving()">Guardar cuenta</button>
      @if (editingId() !== null) { <button type="button" (click)="reset()">Cancelar</button> }
    </form>

    <div class="panel table">
      <table>
        <thead><tr><th>Nombre</th><th>Tipo</th><th class="num">Saldo inicial</th><th></th></tr></thead>
        <tbody>
          @for (a of items(); track a.id) {
            <tr>
              <td>{{ a.name }}</td><td>{{ types[a.type] }}</td>
              <td class="num">{{ a.initialBalance | money }}</td>
              <td class="actions">
                <button type="button" (click)="edit(a)">Editar</button>
                <button type="button" (click)="remove(a)">Eliminar</button>
              </td>
            </tr>
          } @empty { <tr><td colspan="4">No hay cuentas todavía.</td></tr> }
        </tbody>
      </table>
    </div>`,
})
export class Accounts {
  private readonly service = inject(AccountService);
  protected readonly types = ACCOUNT_TYPES;
  protected readonly typeKeys = Object.keys(ACCOUNT_TYPES) as AccountType[];
  protected readonly items = signal<Account[]>([]);
  protected readonly editingId = signal<number | null>(null);
  protected readonly error = signal('');
  protected readonly saving = signal(false);
  protected readonly form = inject(FormBuilder).group({
    name: ['', notBlank],
    type: ['CASH' as AccountType, Validators.required],
    initialBalance: [0 as number | null, [Validators.required, twoDecimals]],
  });

  private readonly fail = (e: HttpErrorResponse) => {
    this.saving.set(false);
    this.error.set(errorMessage(e));
  };

  constructor() { this.load(); }

  private load() {
    this.service.list().subscribe({ next: list => this.items.set(list), error: this.fail });
  }

  invalid(name: 'name' | 'initialBalance') {
    const c = this.form.controls[name];
    return c.touched && c.invalid;
  }

  edit(a: Account) {
    this.editingId.set(a.id);
    this.form.reset(a);
  }

  reset() {
    this.editingId.set(null);
    this.form.reset({ name: '', type: 'CASH', initialBalance: 0 });
  }

  save() {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;
    const v = this.form.getRawValue();
    this.error.set('');
    this.saving.set(true);
    this.service.save(this.editingId(), { name: v.name!, type: v.type!, initialBalance: v.initialBalance! })
      .subscribe({ next: () => { this.saving.set(false); this.reset(); this.load(); }, error: this.fail });
  }

  remove(a: Account) {
    if (!confirm(`¿Eliminar la cuenta "${a.name}"?`)) return;
    this.error.set('');
    this.service.delete(a.id).subscribe({
      next: () => { if (this.editingId() === a.id) this.reset(); this.load(); },
      error: this.fail,
    });
  }
}
