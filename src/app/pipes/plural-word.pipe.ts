import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'pluralWord',
  standalone: true,
})
export class PluralWordPipe implements PipeTransform {
  transform(value: string): string {
    return `${value}s`;
  }
}
