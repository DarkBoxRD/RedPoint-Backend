import { eq, desc, sql } from "drizzle-orm";
import * as schema from "@db/schema";
import { getDb } from "./connection";

export async function findOperatorByEmail(email: string) {
  const rows = await getDb()
    .select()
    .from(schema.operators)
    .where(eq(schema.operators.email, email))
    .limit(1);
  return rows.at(0);
}

export async function findOperatorById(id: number) {
  const rows = await getDb()
    .select()
    .from(schema.operators)
    .where(eq(schema.operators.id, id))
    .limit(1);
  return rows.at(0);
}

export async function createOperator(data: {
  fullName: string;
  email: string;
  passwordHash: string;
  motto: string;
  bio1: string;
  bio2: string;
}) {
  const result = await getDb()
    .insert(schema.operators)
    .values({
      fullName: data.fullName,
      email: data.email,
      passwordHash: data.passwordHash,
      motto: data.motto,
      bio1: data.bio1,
      bio2: data.bio2,
      skillPentesting: 50,
      skillNetwork: 50,
      skillScripting: 50,
      rankingPoints: 0,
      role: "operador",
    })
    .$returningId();

  const id = result[0]?.id;
  if (!id) throw new Error("Failed to create operator");

  return findOperatorById(id);
}

export async function getTopOperators(limit: number = 10) {
  return getDb()
    .select({
      id: schema.operators.id,
      fullName: schema.operators.fullName,
      email: schema.operators.email,
      avatarUrl: schema.operators.avatarUrl,
      motto: schema.operators.motto,
      rankingPoints: schema.operators.rankingPoints,
      role: schema.operators.role,
    })
    .from(schema.operators)
    .orderBy(desc(schema.operators.rankingPoints))
    .limit(limit);
}

export async function updateOperatorPoints(operatorId: number, points: number) {
  await getDb()
    .update(schema.operators)
    .set({
      rankingPoints: sql`${schema.operators.rankingPoints} + ${points}`,
    })
    .where(eq(schema.operators.id, operatorId));
}

export async function getOperatorWithCerts(operatorId: number) {
  const operator = await findOperatorById(operatorId);
  if (!operator) return null;

  const certs = await getDb()
    .select({
      id: schema.operatorCertifications.id,
      credlyUrl: schema.operatorCertifications.credlyUrl,
      validationStatus: schema.operatorCertifications.validationStatus,
      submittedAt: schema.operatorCertifications.submittedAt,
      certName: schema.certifications.name,
      certIssuer: schema.certifications.issuer,
      pointsAwarded: schema.certifications.pointsAwarded,
    })
    .from(schema.operatorCertifications)
    .innerJoin(
      schema.certifications,
      eq(schema.operatorCertifications.certificationId, schema.certifications.id)
    )
    .where(eq(schema.operatorCertifications.operatorId, operatorId))
    .orderBy(desc(schema.operatorCertifications.submittedAt));

  const achievements = await getDb()
    .select({
      id: schema.achievements.id,
      name: schema.achievements.name,
      description: schema.achievements.description,
      iconName: schema.achievements.iconName,
      earnedAt: schema.operatorAchievements.earnedAt,
    })
    .from(schema.operatorAchievements)
    .innerJoin(
      schema.achievements,
      eq(schema.operatorAchievements.achievementId, schema.achievements.id)
    )
    .where(eq(schema.operatorAchievements.operatorId, operatorId));

  return { ...operator, certifications: certs, achievements };
}
