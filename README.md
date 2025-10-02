# Roteiro Facil (Next.js 15 + TypeScript)

## Configuração

1. Dependências:
- zod
- react-hook-form

2. Variáveis de ambiente (.env.local):
```
NEXT_PUBLIC_API_BASE_URL=https://roteiro-facil-api.vercel.app
NEXT_PUBLIC_APP_NAME=Roteiro Facil
NEXT_PUBLIC_API_TIMEOUT_MS=15000
```

3. Scripts:
- dev: `next dev`
- build: `next build`
- start: `next start`

4. Rodar em desenvolvimento:
```
npm install
npm run dev
```
Abra http://localhost:3000

## Fluxos
- Cadastro: /cadastro
- Login: /login
- Gerar roteiro: /gerar
- Meus Roteiros: /roteiros
- Dashboard: /dashboard
- Perfil: /perfil

## Observações
- Autenticação via Bearer token (salvo em localStorage rf_token).
- Em 401, o token é limpo e o app redireciona para /login.
- CSS Modules e componentes simples; sem Tailwind.
