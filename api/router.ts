import { authRouter } from "./auth-router";
import { operatorRouter } from "./operator-router";
import { createRouter, publicQuery } from "./middleware";

export const appRouter = createRouter({
  ping: publicQuery.query(() => ({ ok: true, ts: Date.now() })),
  auth: authRouter,
  operator: operatorRouter,
});

export type AppRouter = typeof appRouter;
