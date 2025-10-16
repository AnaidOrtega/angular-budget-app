import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { BudgetService } from '../services/budget.service';
import { ThemeContent } from '../interfaces/theme.interface';
import { theme } from '../constants/theme';
import { PluralWordPipe } from '../pipes/plural-word.pipe';
import { Concept } from '../models/concept.model';

@Component({
  selector: 'app-budget-list',
  standalone: true,
  imports: [CommonModule, PluralWordPipe],
  templateUrl: './budget-list.component.html',
  styleUrl: './budget-list.component.scss',
})
export class BudgetListComponent {
  @Input() type: 'income' | 'outcome' = 'income';
  @Input() concepts: Concept[] = [];
  theme: ThemeContent = theme.income;

  constructor(private budgetService: BudgetService) {}

  ngOnInit() {
    this.theme = this.budgetService.getTheme(this.type);
  }

  removeConcept(description: string) {
    this.budgetService.deleteConcept({ name: description, type: this.type });
  }
}
