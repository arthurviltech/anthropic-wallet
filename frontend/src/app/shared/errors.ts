import { HttpErrorResponse } from '@angular/common/http';

export function errorMessage(error: HttpErrorResponse): string {
  if (error.status === 0) {
    return 'No se pudo conectar con la API. Comprueba que el backend esté en marcha en http://localhost:8080.';
  }
  const fields = Object.values<string>(error.error?.fieldErrors ?? {});
  const message: string = error.error?.message ?? `Error ${error.status} en el servidor`;
  return fields.length ? `${message}: ${fields.join('. ')}` : message;
}
