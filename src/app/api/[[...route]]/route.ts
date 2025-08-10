import { Hono } from "hono";
import { handle } from "hono/vercel";
import auth from "@/features/auth/server/route";

const app = new Hono().basePath("/api");

const routes = app.route("/authen", auth);
console.log("🚀 ~ routes:", routes);

export const GET = handle(app);
export const POST = handle(app);

// Infer the type of the application
export type AppType = typeof routes;
