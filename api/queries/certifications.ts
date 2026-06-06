import { eq, desc } from "drizzle-orm";
import * as schema from "@db/schema";
import { getDb } from "./connection";

export async function getAllCertifications() {
  return getDb()
    .select()
    .from(schema.certifications)
    .orderBy(desc(schema.certifications.pointsAwarded));
}

export async function findCertificationById(id: number) {
  const rows = await getDb()
    .select()
    .from(schema.certifications)
    .where(eq(schema.certifications.id, id))
    .limit(1);
  return rows.at(0);
}

export async function submitCertification(data: {
  operatorId: number;
  certificationId: number;
  credlyUrl: string;
}) {
  const result = await getDb()
    .insert(schema.operatorCertifications)
    .values({
      operatorId: data.operatorId,
      certificationId: data.certificationId,
      credlyUrl: data.credlyUrl,
      validationStatus: "pendiente",
    })
    .$returningId();

  return result[0]?.id;
}

export async function getOperatorCertifications(operatorId: number) {
  return getDb()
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
}

export async function approveCertification(certificationId: number) {
  await getDb()
    .update(schema.operatorCertifications)
    .set({
      validationStatus: "aprobado",
      reviewedAt: new Date(),
    })
    .where(eq(schema.operatorCertifications.id, certificationId));
}

export async function rejectCertification(certificationId: number) {
  await getDb()
    .update(schema.operatorCertifications)
    .set({
      validationStatus: "rechazado",
      reviewedAt: new Date(),
    })
    .where(eq(schema.operatorCertifications.id, certificationId));
}

export async function getPendingCertifications() {
  return getDb()
    .select({
      id: schema.operatorCertifications.id,
      credlyUrl: schema.operatorCertifications.credlyUrl,
      validationStatus: schema.operatorCertifications.validationStatus,
      submittedAt: schema.operatorCertifications.submittedAt,
      operatorId: schema.operatorCertifications.operatorId,
      operatorName: schema.operators.fullName,
      operatorEmail: schema.operators.email,
      certName: schema.certifications.name,
      certIssuer: schema.certifications.issuer,
      pointsAwarded: schema.certifications.pointsAwarded,
    })
    .from(schema.operatorCertifications)
    .innerJoin(
      schema.operators,
      eq(schema.operatorCertifications.operatorId, schema.operators.id)
    )
    .innerJoin(
      schema.certifications,
      eq(schema.operatorCertifications.certificationId, schema.certifications.id)
    )
    .where(eq(schema.operatorCertifications.validationStatus, "pendiente"))
    .orderBy(desc(schema.operatorCertifications.submittedAt));
}

export async function seedCertifications() {
  const existing = await getDb()
    .select()
    .from(schema.certifications)
    .limit(1);

  if (existing.length > 0) return;

  await getDb().insert(schema.certifications).values([
    { name: "eJPTv2", issuer: "eLearnSecurity", pointsAwarded: 100 },
    { name: "Security+", issuer: "CompTIA", pointsAwarded: 100 },
    { name: "CEH", issuer: "EC-Council", pointsAwarded: 150 },
    { name: "OSCP", issuer: "Offensive Security", pointsAwarded: 400 },
    { name: "CISSP", issuer: "ISC2", pointsAwarded: 500 },
  ]);
}
