import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Account, Category, Summary, Transaction, TransactionInput } from '../models/models';

export const API_URL = 'http://localhost:8080/api';

abstract class CrudService<T, Input> {
  protected readonly http = inject(HttpClient);
  protected abstract readonly path: string;

  private get url() { return `${API_URL}/${this.path}`; }

  list() { return this.http.get<T[]>(this.url); }
  /** Crea si no hay id; en otro caso actualiza. */
  save(id: number | null, input: Input) {
    return id === null ? this.http.post<T>(this.url, input) : this.http.put<T>(`${this.url}/${id}`, input);
  }
  delete(id: number) { return this.http.delete<void>(`${this.url}/${id}`); }
}

@Injectable({ providedIn: 'root' })
export class AccountService extends CrudService<Account, Omit<Account, 'id'>> {
  protected readonly path = 'accounts';
}

@Injectable({ providedIn: 'root' })
export class CategoryService extends CrudService<Category, Omit<Category, 'id'>> {
  protected readonly path = 'categories';
}

@Injectable({ providedIn: 'root' })
export class TransactionService extends CrudService<Transaction, TransactionInput> {
  protected readonly path = 'transactions';
}

@Injectable({ providedIn: 'root' })
export class DashboardService {
  private readonly http = inject(HttpClient);
  summary() { return this.http.get<Summary>(`${API_URL}/dashboard/summary`); }
}
