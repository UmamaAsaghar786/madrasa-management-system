import { Type, Static } from "@sinclair/typebox";

export const LoginBody = Type.Object({
  email: Type.String({ format: "email" }),
  password: Type.String({ minLength: 1 }),
});
export type LoginBodyType = Static<typeof LoginBody>;

export const VerifyLoginOtpBody = Type.Object({
  email: Type.String({ format: "email" }),
  code: Type.String({ minLength: 6, maxLength: 6 }),
});
export type VerifyLoginOtpBodyType = Static<typeof VerifyLoginOtpBody>;

export const ForgotPasswordBody = Type.Object({
  email: Type.String({ format: "email" }),
});
export type ForgotPasswordBodyType = Static<typeof ForgotPasswordBody>;

export const VerifyResetOtpBody = Type.Object({
  email: Type.String({ format: "email" }),
  code: Type.String({ minLength: 6, maxLength: 6 }),
});
export type VerifyResetOtpBodyType = Static<typeof VerifyResetOtpBody>;

export const ResetPasswordBody = Type.Object({
  email: Type.String({ format: "email" }),
  resetToken: Type.String({ minLength: 1 }),
  newPassword: Type.String({ minLength: 6 }),
});
export type ResetPasswordBodyType = Static<typeof ResetPasswordBody>;