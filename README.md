# To-Do List API (NestJS + GraphQL + Prisma) + Next.js Frontend

## Backend

```bash
cd backend
npm install
npm run prisma:migrate   # creates dev.db (SQLite) and applies the schema
npm run start:dev
```

GraphQL Playground: http://localhost:3000/graphql

Example queries:

```graphql
mutation {
  createTodo(input: { title: "Buy milk" }) { id title completed }
}

query {
  todos { id title completed createdAt }
}

mutation {
  updateTodo(id: 1, input: { completed: true }) { id completed }
}

mutation {
  deleteTodo(id: 1) { id }
}
```

To use MySQL instead of SQLite: change `provider = "sqlite"` to `provider = "mysql"`
in `prisma/schema.prisma`, and set `DATABASE_URL` in `.env` to your MySQL connection
string (e.g. `mysql://user:password@localhost:3306/tododb`).

## Frontend

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:3001 (or whatever port Next.js picks) — make sure the
backend is running on port 3000 first. The frontend talks to the API at
`http://localhost:3000/graphql` (configurable via `NEXT_PUBLIC_GRAPHQL_URL`).

## Structure

```
backend/
  prisma/schema.prisma       # Todo model
  src/
    app.module.ts            # wires GraphQLModule (schema-first) + TodoModule
    main.ts
    prisma/prisma.service.ts
    todo/
      todo.graphql           # SDL schema (Query/Mutation/types)
      todo.module.ts
      todo.resolver.ts
      todo.service.ts        # CRUD via Prisma
      dto/todo.types.ts

frontend/
  lib/apolloClient.ts
  pages/_app.tsx
  pages/index.tsx            # list, add, toggle, delete
```
