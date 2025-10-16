import { Concept } from '../models/concept.model';

export type TConcept = 'income' | 'outcome';

export interface IBudgetData {
  budget: number;
  totalIncome: number;
  totalOutcome: number;
  totalOutcomePercentage: number;
  incomes: Concept[];
  outcomes: Concept[];
}
