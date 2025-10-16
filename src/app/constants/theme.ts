import { ITheme } from '../interfaces/theme.interface';

export const theme: ITheme = {
  income: {
    inputClass: 'form-control border border-success',
    buttonClass: 'btn btn-success',
    dropdownClass: 'btn btn-success dropdown-toggle',
    inconClass: 'fa fa-check-circle-o',
    textClass: 'text-success',
    sectionClass:
      'bg-success-subtle border border-success p-2 rounded-3 text-center',
  },
  outcome: {
    inputClass: 'form-control border border-danger',
    buttonClass: 'btn btn-danger',
    dropdownClass: 'btn btn-danger dropdown-toggle',
    inconClass: 'fa fa-times-circle-o',
    textClass: 'text-danger',
    sectionClass:
      'bg-danger-subtle border border-danger p-2 rounded-3 text-center',
  },
};
