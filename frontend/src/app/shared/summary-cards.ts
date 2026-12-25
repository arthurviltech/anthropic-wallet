import { Component, input } from '@angular/core';
import { Summary } from '../models/models';
import { MoneyPipe } from './money.pipe';

@Component({
  selector: 'app-summary-cards',
  imports: [MoneyPipe],
  template: `
    <div class="cards">
      <article class="card main">
        <h2>Balance total</h2>
        <p [class.negative]="summary().totalBalance < 0">{{ summary().totalBalance | money }}</p>
      </article>
      <article class="card"><h2>Ingresos</h2><p class="positive">{{ summary().totalIncome | money }}</p></article>
      <article class="card"><h2>Gastos</h2><p class="negative">{{ summary().totalExpense | money }}</p></article>
    </div>`,
})
export class SummaryCards {
  readonly summary = input.required<Summary>();
}
