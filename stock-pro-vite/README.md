# Stock Pro — Vite + React + MUI

Gestão de stock moderna com login (mock), rotas protegidas, dashboard com tendências (Recharts), CRUD de inventário, alertas de baixo stock, importação/exportação CSV e dark mode.

## Como rodar
1. **Instalar dependências**
   ```bash
   npm install
   ```
2. **Iniciar**
   ```bash
   npm run dev
   ```
3. Abrir `http://localhost:5173`

## Login demo
- Email: `admin@demo.com`
- Password: `admin123`

> Nota: Autenticação mock usando localStorage. Para produção, substituir por API real com JWT.

## Principais libs
- React + Vite
- Material UI
- React Router v6
- Zustand (estado)
- Recharts (gráficos)
- PapaParse (CSV)
