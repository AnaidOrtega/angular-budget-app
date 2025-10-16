import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { BudgetService } from '../services/budget.service';
import { ThemeContent } from '../interfaces/theme.interface';
import { theme } from '../constants/theme';
import { FormsModule } from '@angular/forms';
import { Concept } from '../models/concept.model';

@Component({
  selector: 'app-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './form.component.html',
  styleUrl: './form.component.scss',
})
export class FormComponent {
  type: 'income' | 'outcome' = 'income';
  theme: ThemeContent = theme.income;
  description: string = '';
  amount: number | null = null;

  constructor(private budgetService: BudgetService) {}

  setTheme() {
    this.theme = this.budgetService.getTheme(this.type);
  }

  ngOnInit() {
    this.setTheme();
  }

  setType(value: 'income' | 'outcome') {
    this.type = value;
    this.setTheme();
  }

  saveConcept(e: Event) {
    e.preventDefault();

    if (this.description === '' || !this.amount) {
      alert('Llena todos los campos');
      return;
    }

    const concept = new Concept(this.description, this.amount);

    this.budgetService.saveConcept({
      type: this.type,
      concept,
    });
  }
}
