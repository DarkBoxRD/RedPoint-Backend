import { z } from "zod";
import { TRPCError } from "@trpc/server";
import { createRouter, publicQuery } from "./middleware";
import {
  hashPassword,
  verifyPassword,
  signLocalToken,
  verifyLocalToken,
} from "./lib/auth-local";
import {
  findOperatorByEmail,
  findOperatorById,
  createOperator,
  getTopOperators,
  getOperatorWithCerts,
} from "./queries/operators";
import {
  getAllCertifications,
  submitCertification,
  getOperatorCertifications,
  findCertificationById,
  seedCertifications,
} from "./queries/certifications";

export const operatorRouter = createRouter({
  seed: publicQuery.mutation(async () => {
    await seedCertifications();
    return { success: true };
  }),

  register: publicQuery
    .input(
      z.object({
        fullName: z.string().min(2).max(100),
        email: z.string().email(),
        password: z.string().min(8),
        motto: z.string().min(1).max(255),
        bio1: z.string().min(1).max(1000),
        bio2: z.string().min(1).max(1000),
      })
    )
    .mutation(async ({ input }) => {
      const existing = await findOperatorByEmail(input.email);
      if (existing) {
        throw new TRPCError({
          code: "CONFLICT",
          message: "El correo ya está registrado.",
        });
      }

      const passwordHash = await hashPassword(input.password);
      const operator = await createOperator({
        fullName: input.fullName,
        email: input.email,
        passwordHash,
        motto: input.motto,
        bio1: input.bio1,
        bio2: input.bio2,
      });

      if (!operator) {
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Error al crear el operador.",
        });
      }

      const token = signLocalToken({
        operatorId: operator.id,
        email: operator.email,
        role: operator.role,
      });

      return {
        token,
        operator: {
          id: operator.id,
          fullName: operator.fullName,
          email: operator.email,
          motto: operator.motto,
          avatarUrl: operator.avatarUrl,
          rankingPoints: operator.rankingPoints,
          role: operator.role,
        },
      };
    }),

  login: publicQuery
    .input(
      z.object({
        email: z.string().email(),
        password: z.string(),
      })
    )
    .mutation(async ({ input }) => {
      const operator = await findOperatorByEmail(input.email);
      if (!operator) {
        throw new TRPCError({
          code: "UNAUTHORIZED",
          message: "Credenciales inválidas.",
        });
      }

      const valid = await verifyPassword(input.password, operator.passwordHash);
      if (!valid) {
        throw new TRPCError({
          code: "UNAUTHORIZED",
          message: "Credenciales inválidas.",
        });
      }

      const token = signLocalToken({
        operatorId: operator.id,
        email: operator.email,
        role: operator.role,
      });

      return {
        token,
        operator: {
          id: operator.id,
          fullName: operator.fullName,
          email: operator.email,
          motto: operator.motto,
          avatarUrl: operator.avatarUrl,
          rankingPoints: operator.rankingPoints,
          role: operator.role,
        },
      };
    }),

  me: publicQuery.query(async ({ ctx }) => {
    const authHeader = ctx.req.headers.get("x-local-auth-token");
    if (!authHeader) return null;

    const claim = verifyLocalToken(authHeader);
    if (!claim) return null;

    const operator = await findOperatorById(claim.operatorId);
    if (!operator) return null;

    return {
      id: operator.id,
      fullName: operator.fullName,
      email: operator.email,
      motto: operator.motto,
      bio1: operator.bio1,
      bio2: operator.bio2,
      avatarUrl: operator.avatarUrl,
      rankingPoints: operator.rankingPoints,
      role: operator.role,
      skillPentesting: operator.skillPentesting,
      skillNetwork: operator.skillNetwork,
      skillScripting: operator.skillScripting,
    };
  }),

  profile: publicQuery
    .input(z.object({ id: z.number() }))
    .query(async ({ input }) => {
      const profile = await getOperatorWithCerts(input.id);
      if (!profile) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Operador no encontrado.",
        });
      }
      return profile;
    }),

  leaderboard: publicQuery.query(async () => {
    return getTopOperators(10);
  }),

  certifications: publicQuery.query(async () => {
    return getAllCertifications();
  }),

  submitCert: publicQuery
    .input(
      z.object({
        operatorId: z.number(),
        certificationId: z.number(),
        credlyUrl: z.string().url(),
        token: z.string(),
      })
    )
    .mutation(async ({ input }) => {
      const claim = verifyLocalToken(input.token);
      if (!claim || claim.operatorId !== input.operatorId) {
        throw new TRPCError({
          code: "UNAUTHORIZED",
          message: "Token inválido.",
        });
      }

      const cert = await findCertificationById(input.certificationId);
      if (!cert) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Certificación no encontrada.",
        });
      }

      if (!input.credlyUrl.includes("credly.com")) {
        throw new TRPCError({
          code: "BAD_REQUEST",
          message: "URL de Credly inválida.",
        });
      }

      const id = await submitCertification({
        operatorId: input.operatorId,
        certificationId: input.certificationId,
        credlyUrl: input.credlyUrl,
      });

      return { success: true, id };
    }),

  myCerts: publicQuery
    .input(z.object({ operatorId: z.number(), token: z.string() }))
    .query(async ({ input }) => {
      const claim = verifyLocalToken(input.token);
      if (!claim || claim.operatorId !== input.operatorId) {
        throw new TRPCError({
          code: "UNAUTHORIZED",
          message: "Token inválido.",
        });
      }

      return getOperatorCertifications(input.operatorId);
    }),
});
