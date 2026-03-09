import express from "express";

import { getDataStoreStatus } from "./data/storage.js";
import { churchesRouter } from "./routes/churches.js";
import { earlyAccessRouter } from "./routes/earlyAccess.js";
import { publicRouter } from "./routes/public.js";

export function createApp() {
  const app = express();

  app.use((req, res, next) => {
    res.header("Access-Control-Allow-Origin", "*");
    res.header("Access-Control-Allow-Headers", "Content-Type");
    res.header("Access-Control-Allow-Methods", "GET,POST,PATCH,OPTIONS");

    if (req.method === "OPTIONS") {
      res.sendStatus(204);
      return;
    }

    next();
  });

  app.use(express.json());

  app.get("/health", async (_req, res) => {
    const storage = await getDataStoreStatus();

    res.json({
      status: "ok",
      service: "churchos-api",
      storage,
    });
  });

  app.use("/early-access", earlyAccessRouter);
  app.use("/public", publicRouter);
  app.use("/churches/:churchId", churchesRouter);

  app.use((_req, res) => {
    res.status(404).json({
      error: "not_found",
    });
  });

  return app;
}
