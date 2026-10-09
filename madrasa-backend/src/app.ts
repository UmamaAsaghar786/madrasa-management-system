import Fastify from "fastify";
import cors from "@fastify/cors";
import cookie from "@fastify/cookie";
import { authService } from "./modules/auth/auth.service";
import { env } from "./config/env";
import dbPlugin from "./plugins/db.plugin";
import swaggerPlugin from "./plugins/swagger.plugin";
import jwtPlugin from "./plugins/jwt.plugin";
import { AppError } from "./core/errors/AppError";
import { failure } from "./core/http/response";

import authRoutes from "./modules/auth/auth.routes";
import otpRoutes from "./modules/otp/otp.routes";
import studentRoutes from "./modules/student/student.routes";
import teacherRoutes from "./modules/teacher/teacher.routes";
import classRoutes from "./modules/class/class.routes";
import roznamaRoutes from "./modules/roznama/roznama.routes";
import leaveRoutes from "./modules/leave/leave.routes";
import chatRoutes from "./modules/chat/chat.routes";
import admissionRoutes from "./modules/admission/admission.routes";

export function buildApp() {
  const app = Fastify({ logger: true });

  app.register(cors, {
    origin: (origin, cb) => {
      cb(null, true);
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization", "Cookie"],
  });
  app.register(cookie);
  app.register(jwtPlugin);
  app.register(dbPlugin);
  app.register(swaggerPlugin);

  app.setErrorHandler((err: any, request, reply) => {
    if (err instanceof AppError) return failure(reply, err.statusCode, err.code, err.message);
    if (err?.validation) return failure(reply, 400, "BAD_REQUEST", err.message);
    request.log.error(err);
    return failure(reply, 500, "INTERNAL_ERROR", "Something went wrong");
  });

  // app.register(authRoutes, { prefix: "/api/v1/auth" });
  // app.register(otpRoutes, { prefix: "/api/v1/otp" });
  // app.register(studentRoutes, { prefix: "/api/v1/students" });
  // app.register(teacherRoutes, { prefix: "/api/v1/teachers" });
  // app.register(classRoutes, { prefix: "/api/v1/classes" });
  // app.register(roznamaRoutes, { prefix: "/api/v1/roznama" });
  // app.register(leaveRoutes, { prefix: "/api/v1/leave-requests" });
  // app.register(chatRoutes, { prefix: "/api/v1/chat" });
  // app.register(admissionRoutes, { prefix: "/api/v1/admissions" });

  app.get("/health", async () => ({ status: "ok" }));
  authService.ensureSeedAdmin().catch(console.error); // seed on startup

  return app;
}