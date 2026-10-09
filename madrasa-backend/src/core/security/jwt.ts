import { FastifyInstance } from "fastify";

export interface TokenPayload {
  id: string;
  email: string;
  role: string;
}

export function generateAccessToken(fastify: FastifyInstance, payload: TokenPayload): string {
  return fastify.jwt.sign(payload, { expiresIn: "15m" });
}

export function generateRefreshToken(fastify: FastifyInstance, payload: TokenPayload): string {
  return fastify.jwt.sign(payload, { expiresIn: "7d" });
}

export function verifyToken(fastify: FastifyInstance, token: string): TokenPayload {
  return fastify.jwt.verify(token) as TokenPayload;
}