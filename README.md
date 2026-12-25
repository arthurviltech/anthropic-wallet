# anthropic-wallet

MVP de finanzas personales: Spring Boot 4.2.1 + SQLite (`backend`) y Angular 22 (`frontend`).

## Requisitos
- JDK 25 y Maven 3.9+
- Node.js 22.22.3+ (rama 22), 24.15+ o 26+, con npm

## Backend (http://localhost:8080)
```bash
cd backend
mvn test               # test del cálculo de balance
mvn spring-boot:run    # crea wallet.db dentro de backend/
```
Si ejecutas desde IntelliJ, usa `backend` como *Working directory* para que `wallet.db` quede ahí.

## Frontend (http://localhost:4200)
En otra terminal:
```bash
cd frontend
npm ci
npm start
```

## Endpoints
| Método | Ruta | Descripción |
|---|---|---|
| GET, POST | `/api/accounts` | Listar y crear cuentas |
| GET, PUT, DELETE | `/api/accounts/{id}` | Ver, editar y eliminar una cuenta |
| GET, POST | `/api/categories` | Listar y crear categorías |
| GET, PUT, DELETE | `/api/categories/{id}` | Ver, editar y eliminar una categoría |
| GET, POST | `/api/transactions` | Listar y crear transacciones |
| GET, PUT, DELETE | `/api/transactions/{id}` | Ver, editar y eliminar una transacción |
| GET | `/api/dashboard/summary` | Balance total, ingresos, gastos y balance por cuenta |

Ejemplo de transacción:
```json
{"description":"Tacos","amount":25.50,"type":"EXPENSE","date":"2026-12-25","accountId":1,"categoryId":1}
```

Errores: `{"timestamp":"…","status":400,"message":"…","fieldErrors":{"amount":"…"}}`

## Reglas y decisiones
- Los montos son `BigDecimal` en Java y se guardan como centavos enteros, porque SQLite no tiene decimales exactos.
- La categoría debe ser del mismo tipo (ingreso o gasto) que la transacción.
- No se pueden eliminar cuentas o categorías con transacciones, ni cambiar el tipo de una categoría en uso.
- La interfaz muestra los montos en pesos mexicanos (`frontend/src/app/shared/money.pipe.ts`).
- En cuentas de crédito, una deuda inicial se captura como saldo negativo.
