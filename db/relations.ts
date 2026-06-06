import { relations } from "drizzle-orm";
import {
  operators,
  certifications,
  operatorCertifications,
  achievements,
  operatorAchievements,
} from "./schema";

export const operatorsRelations = relations(operators, ({ many }) => ({
  certifications: many(operatorCertifications),
  achievements: many(operatorAchievements),
}));

export const certificationsRelations = relations(certifications, ({ many }) => ({
  operatorCerts: many(operatorCertifications),
}));

export const operatorCertificationsRelations = relations(
  operatorCertifications,
  ({ one }) => ({
    operator: one(operators, {
      fields: [operatorCertifications.operatorId],
      references: [operators.id],
    }),
    certification: one(certifications, {
      fields: [operatorCertifications.certificationId],
      references: [certifications.id],
    }),
  })
);

export const achievementsRelations = relations(achievements, ({ many }) => ({
  operatorAchievements: many(operatorAchievements),
}));

export const operatorAchievementsRelations = relations(
  operatorAchievements,
  ({ one }) => ({
    operator: one(operators, {
      fields: [operatorAchievements.operatorId],
      references: [operators.id],
    }),
    achievement: one(achievements, {
      fields: [operatorAchievements.achievementId],
      references: [achievements.id],
    }),
  })
);
