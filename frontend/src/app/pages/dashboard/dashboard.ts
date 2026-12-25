import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ACCOUNT_TYPES, Summary } from '../../models/models';
import { DashboardService } from '../../services/api';
import { errorMessage } from '../../shared/errors';
import { MoneyPipe } from '../../shared/money.pipe';
import { SummaryCards } from '../../shared/summary-cards';

@Component({
  selector: 'app-dashboard',
  imports: [RouterLink, MoneyPipe, SummaryCards],
  template: `
    <h1>Resumen</h1>
    @if (error()) {
      <p class="alert" role="alert">{{ error() }} <button type="button" (click)="load()">Reintentar</button></p>
    }
    @if (summary(); as s) {
      <app-summary-cards [summary]="s" />
      <section class="panel">
        <h2>Balance por cuenta</h2>
        <ul class="ledger">
          @for (a of s.accounts; track a.accountId) {
            <li>
              <span>{{ a.name }} <small>{{ types[a.type] }}</small></span>
              <strong [class.negative]="a.balance < 0">{{ a.balance | money }}</strong>
            </li>
          } @empty {
            <li><span>Aún no hay cuentas. <a routerLink="/cuentas">Crea la primera</a></span></li>
          }
        </ul>
      </section>
    } @else if (!error()) {
      <p>Cargando…</p>
    }`,
})
export class Dashboard {
  private readonly service = inject(DashboardService);
  protected readonly types = ACCOUNT_TYPES;
  protected readonly summary = signal<Summary | null>(null);
  protected readonly error = signal('');

  constructor() { this.load(); }

  load() {
    this.error.set('');
    this.service.summary().subscribe({
      next: s => this.summary.set(s),
      error: (e: HttpErrorResponse) => this.error.set(errorMessage(e)),
    });
  }
}
