src/
├── config/
│ ├── env.ts
│ └── constants.ts
│
├── db/
│ ├── client.ts
│ ├── schema.ts
│ └── migrations/ ← drizzle-kit generated SQL, versioned
│
├── core/ ← framework-agnostic building blocks, reused everywhere
│ ├── errors/
│ │ └── AppError.ts
│ ├── http/
│ │ ├── response.ts ← success()/failure() envelope
│ │ └── pagination.ts ← shared PaginationQuery/PaginatedResult types
│ ├── security/
│ │ ├── hashing.ts ── node:crypto scrypt
│ │ └── jwt.ts
│ └── types/
│ └── auth.types.ts ← AuthUser, Role
│
├── plugins/
│ ├── db.plugin.ts
│ ├── swagger.plugin.ts
│ └── jwt.plugin.ts ← registers @fastify/jwt with config
│
├── middlewares/
│ ├── auth.middleware.ts ← verifyAuth, requireRole
│ └── ownership.middleware.ts ← requireOwnStudentOrAdmin etc (IDOR guards)
│
├── modules/
│ ├── student/
│ │ ├── student.routes.ts ← URL + schema + middleware wiring ONLY
│ │ ├── student.controller.ts ← was "handler" — request/reply orchestration ONLY
│ │ ├── student.service.ts ← business logic, orchestrates repository calls + rules
│ │ ├── student.repository.ts ← NEW — the ONLY file allowed to import db/client + write Drizzle queries
│ │ ├── student.schema.ts ← TypeBox validation + derived types
│ │ └── student.mapper.ts ← NEW — DB row → API response DTO shaping (optional but production-grade)
│ ├── teacher/
│ │ └── (same 6-file pattern)
│ ├── class/
│ ├── attendance/
│ ├── roznama/
│ ├── leave/
│ ├── chat/
│ ├── admission/
│ └── auth/
│
├── app.ts
└── server.ts
