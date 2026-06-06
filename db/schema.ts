import {
  mysqlTable,
  mysqlEnum,
  varchar,
  text,
  timestamp,
  int,
  bigint,
  index,
} from "drizzle-orm/mysql-core";

// ── OAuth users table (managed by Kimi auth system) ──
export const oauthUsers = mysqlTable("oauth_users", {
  id: int("id").primaryKey().autoincrement(),
  unionId: varchar("unionId", { length: 255 }).notNull().unique(),
  name: varchar("name", { length: 255 }),
  email: varchar("email", { length: 320 }),
  avatar: text("avatar"),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt")
    .defaultNow()
    .notNull()
    .$onUpdate(() => new Date()),
  lastSignInAt: timestamp("lastSignInAt").defaultNow().notNull(),
});

export type User = typeof oauthUsers.$inferSelect;
export type InsertUser = typeof oauthUsers.$inferInsert;
export type OAuthUser = typeof oauthUsers.$inferSelect;
export type InsertOAuthUser = typeof oauthUsers.$inferInsert;

// ── RedPoint operators (community members with local auth) ──
export const operators = mysqlTable(
  "operators",
  {
    id: int("id").primaryKey().autoincrement(),
    fullName: varchar("full_name", { length: 100 }).notNull(),
    email: varchar("email", { length: 100 }).notNull().unique(),
    passwordHash: varchar("password_hash", { length: 255 }).notNull(),
    avatarUrl: varchar("avatar_url", { length: 255 }).default("/assets/logo-transparent.png"),
    motto: varchar("motto", { length: 255 }),
    bio1: text("bio1"),
    bio2: text("bio2"),
    skillPentesting: int("skill_pentesting").default(50).notNull(),
    skillNetwork: int("skill_network").default(50).notNull(),
    skillScripting: int("skill_scripting").default(50).notNull(),
    rankingPoints: int("ranking_points").default(0).notNull(),
    role: mysqlEnum("role", ["operador", "administrador"]).default("operador").notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (table) => ({
    pointsIdx: index("idx_ranking_points").on(table.rankingPoints),
  })
);

export type Operator = typeof operators.$inferSelect;
export type InsertOperator = typeof operators.$inferInsert;

// ── Valid certifications catalog ──
export const certifications = mysqlTable("certifications", {
  id: int("id").primaryKey().autoincrement(),
  name: varchar("name", { length: 100 }).notNull().unique(),
  issuer: varchar("issuer", { length: 100 }).notNull(),
  pointsAwarded: int("points_awarded").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export type Certification = typeof certifications.$inferSelect;
export type InsertCertification = typeof certifications.$inferInsert;

// ── Operator certifications (junction table) ──
export const operatorCertifications = mysqlTable(
  "operator_certifications",
  {
    id: int("id").primaryKey().autoincrement(),
    operatorId: bigint("operator_id", { mode: "number", unsigned: true }).notNull(),
    certificationId: bigint("certification_id", { mode: "number", unsigned: true }).notNull(),
    credlyUrl: varchar("credly_url", { length: 255 }).notNull(),
    validationStatus: mysqlEnum("validation_status", ["pendiente", "aprobado", "rechazado"])
      .default("pendiente")
      .notNull(),
    submittedAt: timestamp("submitted_at").defaultNow().notNull(),
    reviewedAt: timestamp("reviewed_at"),
  },
  (table) => ({
    opIdx: index("idx_op_cert_operator").on(table.operatorId),
    certIdx: index("idx_op_cert_cert").on(table.certificationId),
  })
);

export type OperatorCertification = typeof operatorCertifications.$inferSelect;
export type InsertOperatorCertification = typeof operatorCertifications.$inferInsert;

// ── Achievements / badges ──
export const achievements = mysqlTable("achievements", {
  id: int("id").primaryKey().autoincrement(),
  name: varchar("name", { length: 100 }).notNull(),
  description: text("description").notNull(),
  iconName: varchar("icon_name", { length: 50 }).notNull(),
  pointsRequired: int("points_required").default(0).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export type Achievement = typeof achievements.$inferSelect;
export type InsertAchievement = typeof achievements.$inferInsert;

// ── Operator achievements (junction table) ──
export const operatorAchievements = mysqlTable(
  "operator_achievements",
  {
    id: int("id").primaryKey().autoincrement(),
    operatorId: bigint("operator_id", { mode: "number", unsigned: true }).notNull(),
    achievementId: bigint("achievement_id", { mode: "number", unsigned: true }).notNull(),
    earnedAt: timestamp("earned_at").defaultNow().notNull(),
  },
  (table) => ({
    opAchIdx: index("idx_op_ach_operator").on(table.operatorId),
  })
);

export type OperatorAchievement = typeof operatorAchievements.$inferSelect;
export type InsertOperatorAchievement = typeof operatorAchievements.$inferInsert;