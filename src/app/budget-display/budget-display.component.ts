import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { BudgetService } from '../services/budget.service';
import { IBudgetData } from '../interfaces/budget.interface';

@Component({
  selector: 'app-budget-display',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './budget-display.component.html',
  styleUrl: './budget-display.component.scss',
})
export class BudgetDisplayComponent {
  title: string = 'Available Budget';
  budget: number = 0;
  totalIncome: number = 0;
  totalOutcome: number = 0;
  totalOutcomePercentage = 0;

  constructor(private budgetService: BudgetService) {
    this.budgetService.budgetDataEmitter.subscribe(
      (budgetData: IBudgetData) => {
        const { budget, totalIncome, totalOutcome, totalOutcomePercentage } =
          budgetData;
        this.budget = budget;
        this.totalIncome = totalIncome;
        this.totalOutcome = totalOutcome;
        this.totalOutcomePercentage = totalOutcomePercentage;
      }
    );
  }
}
