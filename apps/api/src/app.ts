import express from "express";

import { churchesRouter } from "./routes/churches.js";

export function createApp() {
  const app = express();

  app.use(express.json());

  app.get("/health", (_req, res) => {
    res.json({
      status: "ok",
      service: "churchos-api",
    });
  });

  app.use("/churches/:churchId", churchesRouter);

  app.use((_req, res) => {
    res.status(404).json({
      error: "not_found",
    });
  });

  return app;
}
