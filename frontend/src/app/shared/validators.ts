import { AbstractControl, ValidationErrors } from '@angular/forms';

export const notBlank = (c: AbstractControl): ValidationErrors | null =>
  String(c.value ?? '').trim() ? null : { blank: true };

export const twoDecimals = (c: AbstractControl): ValidationErrors | null =>
  c.value === null || /^-?\d{1,12}(\.\d{1,2})?$/.test(String(c.value)) ? null : { decimals: true };
