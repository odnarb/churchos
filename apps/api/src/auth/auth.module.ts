import { Module } from "@nestjs/common";

import { AuditModule } from "../audit/audit.module.js";
import { AuthController } from "./auth.controller.js";

@Module({
  controllers: [AuthController],
  imports: [AuditModule],
})
export class AuthModule {}
