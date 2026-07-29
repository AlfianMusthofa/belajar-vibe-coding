import { Elysia } from "elysia";

const port = Number(process.env.PORT) || 3000;

const app = new Elysia()
  .get("/", () => ({
    status: "ok",
    message: "Selamat datang di API Belajar Vibe Coding!",
    stack: ["Bun", "ElysiaJS", "Drizzle ORM", "MySQL"],
  }))
  .get("/health", () => ({
    status: "healthy",
    timestamp: new Date().toISOString(),
  }))
  .listen(port);

console.log(`🚀 Server ElysiaJS berjalan di http://${app.server?.hostname}:${app.server?.port}`);

export type App = typeof app;
