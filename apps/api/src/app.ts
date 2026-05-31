import "reflect-metadata";

import { NestFactory } from "@nestjs/core";

import { AppModule } from "./app.module.js";

import type { INestApplication } from "@nestjs/common";

interface CreateAppOptions {
  bodyParser?: boolean;
}

export async function createApp(options: CreateAppOptions = {}) {
  const app = await NestFactory.create(AppModule, {
    bodyParser: options.bodyParser ?? true,
    logger: false,
  });

  configureApp(app);

  return app;
}

export function configureApp(app: INestApplication) {
  app.enableCors({
    allowedHeaders: ["Content-Type"],
    credentials: true,
    methods: ["GET", "POST", "PATCH", "OPTIONS"],
    origin(
      origin: string | undefined,
      callback: (error: Error | null, origin?: string) => void,
    ) {
      const isLocalOrigin =
        origin?.startsWith("http://localhost:") || origin?.startsWith("http://127.0.0.1:");

      callback(null, isLocalOrigin ? origin : "*");
    },
  });
}
