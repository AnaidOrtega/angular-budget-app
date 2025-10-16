import { Component, LOCALE_ID } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './header/header.component';
import { BudgetDisplayComponent } from './budget-display/budget-display.component';
import localeEs from '@angular/common/locales/es';
import { registerLocaleData } from '@angular/common';
import { FormComponent } from './form/form.component';
import { BudgetListComponent } from './budget-list/budget-list.component';
import { BudgetService } from './services/budget.service';
import { Concept } from './models/concept.model';

registerLocaleData(localeEs, 'es');

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    HeaderComponent,
    BudgetDisplayComponent,
    FormComponent,
    BudgetListComponent,
  ],
  providers: [{ provide: LOCALE_ID, useValue: 'es' }],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  incomes: Concept[] = [];
  outcomes: Concept[] = [];

  constructor(private budgetService: BudgetService) {
    this.budgetService.budgetDataEmitter.subscribe((budgetData) => {
      const { incomes, outcomes } = budgetData;
      this.incomes = incomes;
      this.outcomes = outcomes;
    });
  }
}
