import { DatePipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { forkJoin } from 'rxjs';
import { Account, Category, MOVEMENT_TYPES, MovementType, Summary, Transaction } from '../../models/models';
import { AccountService, CategoryService, DashboardService, TransactionService } from '../../services/api';
import { errorMessage } from '../../shared/errors';
import { MoneyPipe } from '../../shared/money.pipe';
import { SummaryCards } from '../../shared/summary-cards';
import { notBlank, twoDecimals } from '../../shared/validators';

/** Fecha local en formato yyyy-MM-dd (toISOString usaría UTC y podría cambiar de día). */
function today(): string {
  const d = new Date();
  const two = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}`;
}

@Component({
  selector: 'app-transactions',
  imports: [ReactiveFormsModule, RouterLink, DatePipe, MoneyPipe, SummaryCards],
  template: `
    <h1>Transacciones</h1>
    @if (error()) { <p class="alert" role="alert">{{ error() }}</p> }
    @if (summary(); as s) { <app-summary-cards [summary]="s" /> }

    <form class="panel" [formGroup]="form" (ngSubmit)="save()">
      <h2>{{ editingId() === null ? 'Nueva transacción' : 'Editar transacción' }}</h2>
      <div class="fields">
        <label>Tipo
          <select formControlName="type" (change)="form.controls.categoryId.reset()">
            <option value="EXPENSE">Gasto</option><option value="INCOME">Ingreso</option>
          </select>
        </label>
        <label>Descripción <input formControlName="description" maxlength="160">
          @if (invalid('description')) { <small class="negative">Escribe una descripción.</small> }
        </label>
        <label>Monto <input type="number" step="0.01" min="0.01" formControlName="amount">
          @if (invalid('amount')) { <small class="negative">Mayor a 0, con hasta 2 decimales.</small> }
        </label>
        <label>Fecha <input type="date" formControlName="date">
          @if (invalid('date')) { <small class="negative">Elige una fecha válida.</small> }
        </label>
        <label>Cuenta
          <select formControlName="accountId">
            @for (a of accounts(); track a.id) { <option [ngValue]="a.id">{{ a.name }}</option> }
          </select>
          @if (invalid('accountId')) { <small class="negative">Elige una cuenta.</small> }
        </label>
        <label>Categoría
          <select formControlName="categoryId">
            @for (c of categories(); track c.id) {
              @if (c.type === form.controls.type.value) { <option [ngValue]="c.id">{{ c.name }}</option> }
            }
          </select>
          @if (invalid('categoryId')) { <small class="negative">Elige una categoría.</small> }
        </label>
      </div>
      @if (loaded() && (!accounts().length || !categories().length)) {
        <p>Necesitas al menos una <a routerLink="/cuentas">cuenta</a> y una
          <a routerLink="/categorias">categoría</a>.</p>
      }
      <button class="primary" [disabled]="saving()">Guardar transacción</button>
      @if (editingId() !== null) { <button type="button" (click)="reset()">Cancelar</button> }
    </form>

    <div class="panel table">
      <table>
        <thead>
          <tr><th>Fecha</th><th>Descripción</th><th>Cuenta</th><th>Categoría</th><th>Tipo</th>
            <th class="num">Monto</th><th></th></tr>
        </thead>
        <tbody>
          @for (t of items(); track t.id) {
            <tr>
              <td>{{ t.date | date: 'dd/MM/yyyy' }}</td><td>{{ t.description }}</td>
              <td>{{ t.accountName }}</td><td>{{ t.categoryName }}</td><td>{{ types[t.type] }}</td>
              <td class="num" [class]="t.type === 'INCOME' ? 'positive' : 'negative'">
                {{ t.type === 'INCOME' ? '+' : '−' }}{{ t.amount | money }}
              </td>
              <td class="actions">
                <button type="button" (click)="edit(t)">Editar</button>
                <button type="button" (click)="remove(t)">Eliminar</button>
              </td>
            </tr>
          } @empty { <tr><td colspan="7">No hay transacciones todavía.</td></tr> }
        </tbody>
      </table>
    </div>`,
})
export class Transactions {
  private readonly service = inject(TransactionService);
  private readonly accountService = inject(AccountService);
  private readonly categoryService = inject(CategoryService);
  private readonly dashboard = inject(DashboardService);

  protected readonly types = MOVEMENT_TYPES;
  protected readonly items = signal<Transaction[]>([]);
  protected readonly accounts = signal<Account[]>([]);
  protected readonly categories = signal<Category[]>([]);
  protected readonly summary = signal<Summary | null>(null);
  protected readonly editingId = signal<number | null>(null);
  protected readonly error = signal('');
  protected readonly saving = signal(false);
  protected readonly loaded = signal(false);
  protected readonly form = inject(FormBuilder).group({
    description: ['', notBlank],
    amount: [null as number | null, [Validators.required, Validators.min(0.01), twoDecimals]],
    type: ['EXPENSE' as MovementType, Validators.required],
    date: [today(), Validators.required],
    accountId: [null as number | null, Validators.required],
    categoryId: [null as number | null, Validators.required],
  });

  private readonly fail = (e: HttpErrorResponse) => {
    this.saving.set(false);
    this.error.set(errorMessage(e));
  };

  constructor() {
    forkJoin([this.accountService.list(), this.categoryService.list()]).subscribe({
      next: ([accounts, categories]) => {
        this.accounts.set(accounts);
        this.categories.set(categories);
        this.loaded.set(true);
      },
      error: this.fail,
    });
    this.refresh();
  }

  /** Recarga la tabla y los balances tras cada cambio. */
  private refresh() {
    forkJoin([this.service.list(), this.dashboard.summary()]).subscribe({
      next: ([items, summary]) => { this.items.set(items); this.summary.set(summary); },
      error: this.fail,
    });
  }

  invalid(name: 'description' | 'amount' | 'date' | 'accountId' | 'categoryId') {
    const c = this.form.controls[name];
    return c.touched && c.invalid;
  }

  edit(t: Transaction) {
    this.editingId.set(t.id);
    this.form.reset(t);
    window.scrollTo({ top: 0 });
  }

  reset() {
    this.editingId.set(null);
    this.form.reset({ type: 'EXPENSE', date: today(), description: '' });
  }

  save() {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;
    const v = this.form.getRawValue();
    this.error.set('');
    this.saving.set(true);
    this.service.save(this.editingId(), {
      description: v.description!, amount: v.amount!, type: v.type!, date: v.date!,
      accountId: v.accountId!, categoryId: v.categoryId!,
    }).subscribe({ next: () => { this.saving.set(false); this.reset(); this.refresh(); }, error: this.fail });
  }

  remove(t: Transaction) {
    if (!confirm(`¿Eliminar la transacción "${t.description}"?`)) return;
    this.error.set('');
    this.service.delete(t.id).subscribe({
      next: () => { if (this.editingId() === t.id) this.reset(); this.refresh(); },
      error: this.fail,
    });
  }
}
