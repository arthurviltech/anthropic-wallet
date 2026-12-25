import { Pipe, PipeTransform } from '@angular/core';

const format = new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN' });

@Pipe({ name: 'money' })
export class MoneyPipe implements PipeTransform {
  transform(value: number): string { return format.format(value); }
}
