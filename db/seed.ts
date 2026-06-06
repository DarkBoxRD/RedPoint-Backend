import { getDb } from "../api/queries/connection";
import { certifications } from "./schema";

async function seed() {
  const db = getDb();

  const existing = await db.select().from(certifications).limit(1);
  if (existing.length > 0) {
    console.log("Certifications already seeded.");
    return;
  }

  await db.insert(certifications).values([
    { name: "eJPTv2", issuer: "eLearnSecurity", pointsAwarded: 100 },
    { name: "Security+", issuer: "CompTIA", pointsAwarded: 100 },
    { name: "CEH", issuer: "EC-Council", pointsAwarded: 150 },
    { name: "OSCP", issuer: "Offensive Security", pointsAwarded: 400 },
    { name: "CISSP", issuer: "ISC2", pointsAwarded: 500 },
  ]);

  console.log("Seed completed: 5 certifications added.");
}

seed().catch(console.error);
