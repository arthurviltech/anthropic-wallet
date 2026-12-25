import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <header>
      <strong>anthropic-wallet</strong>
      <nav>
        <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }">Resumen</a>
        <a routerLink="/transacciones" routerLinkActive="active">Transacciones</a>
        <a routerLink="/cuentas" routerLinkActive="active">Cuentas</a>
        <a routerLink="/categorias" routerLinkActive="active">Categorías</a>
      </nav>
    </header>
    <main><router-outlet /></main>`,
})
export class App {}
