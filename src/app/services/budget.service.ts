import { EventEmitter, Injectable } from '@angular/core';
import { ThemeContent } from '../interfaces/theme.interface';
import { theme } from '../constants/theme';
import { IBudgetData, TConcept } from '../interfaces/budget.interface';
import { Concept } from '../models/concept.model';
import { filterConcepts, reduceConcepts } from '../utils/concepts';

@Injectable({
  providedIn: 'root',
})
//TIP: usar clases modelo para cada objeto, osea income y outcome o en este caso, concept
// TIP: Hacer un servicio por cada objeto que estamos usando income service - outcome service
// percentage: totalOutcome/totalIncome
export class BudgetService {
  budgetDataEmitter = new EventEmitter<IBudgetData>();

  budgetData: IBudgetData = {
    budget: 0,
    totalIncome: 0,
    totalOutcome: 0,
    totalOutcomePercentage: 0,
    incomes: [],
    outcomes: [],
  };

  constructor() {}

  getTheme(type: 'income' | 'outcome'): ThemeContent {
    return theme[type];
  }

  calculateBudget() {
    this.budgetData.budget =
      this.budgetData.totalIncome - this.budgetData.totalOutcome;

    const percentage =
      this.budgetData.totalOutcome / this.budgetData.totalIncome;
    this.budgetData.totalOutcomePercentage = percentage;
  }

  calculateIncome(concept?: Concept) {
    if (concept) this.budgetData.incomes.push(concept);

    const totalAmount = reduceConcepts(this.budgetData.incomes);
    this.budgetData.totalIncome = totalAmount;
  }

  calculateOutcome(concept?: Concept) {
    if (concept) this.budgetData.outcomes.push(concept);

    const totalAmount = reduceConcepts(this.budgetData.outcomes);
    this.budgetData.totalOutcome = totalAmount;
  }

  emitBudget() {
    this.calculateBudget();
    this.budgetDataEmitter.emit(this.budgetData);
  }

  saveConcept({ type, concept }: { type: TConcept; concept: Concept }) {
    if (type === 'income') {
      this.calculateIncome(concept);
    } else {
      const percentage = concept.amount / this.budgetData.totalIncome;
      console.log('PERCENTAGE: ', percentage);
      this.calculateOutcome(concept);
    }
    this.emitBudget();
  }

  deleteConcept({ name, type }: { type: TConcept; name: string }) {
    if (type === 'income') {
      const filteredIncomes = filterConcepts({
        concepts: this.budgetData.incomes,
        name,
      });
      this.budgetData.incomes = filteredIncomes;
      this.calculateIncome();
    } else {
      const filteredOutcomes = filterConcepts({
        concepts: this.budgetData.outcomes,
        name,
      });
      this.budgetData.outcomes = filteredOutcomes;
      this.calculateOutcome();
    }
    this.emitBudget();
  }
}
