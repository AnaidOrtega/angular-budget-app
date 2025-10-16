import { Concept } from '../models/concept.model';

export const filterConcepts = ({
  concepts,
  name,
}: {
  concepts: Concept[];
  name: string;
}) => {
  return concepts.filter(({ description }) => description !== name);
};

export const reduceConcepts = (concepts: Concept[]) => {
  return concepts.reduce((sum, item) => sum + item.amount, 0);
};
