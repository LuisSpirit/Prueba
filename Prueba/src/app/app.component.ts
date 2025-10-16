import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { TranslatePipe } from './translate.pipe';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, TranslatePipe],
  template: `
    <div class="container">
      <div class="header">
        <h1>{{ 'TITLE' | translate }}</h1>
        <div>
          <button class="btn" (click)="switchLang('es')">ES</button>
          <button class="btn" (click)="switchLang('en')">EN</button>
        </div>
      </div>
      <router-outlet></router-outlet>
    </div>
  `
})
export class AppComponent {
  switchLang(lang:string){ localStorage.setItem('lang', lang); location.reload(); }
}
