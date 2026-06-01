import { Body, Controller, Get, Headers, HttpCode, Inject, Post, Res } from "@nestjs/common";

import { AuditService } from "../audit/audit.service.js";
import {
  clearOperatorSession,
  clearSessionCookie,
  createOperatorSessionForCredentials,
  createSessionCookie,
  getOperatorSessionByToken,
  getOperatorSessionFromRequest,
  readOperatorSessionToken,
} from "./sessionStore.js";
import { badRequest, unauthorized } from "../httpErrors.js";
import { parseSignInBody } from "../parseInputs.js";

interface HeaderResponse {
  setHeader(name: string, value: string | string[]): void;
}

@Controller("auth")
export class AuthController {
  constructor(@Inject(AuditService) private readonly auditService: AuditService) {}

  @Get("session")
  async session(@Headers("cookie") cookieHeader?: string) {
    const session = await getOperatorSessionFromRequest(cookieHeader);

    if (!session) {
      await this.auditService.record({
        type: "auth.session_missing",
        outcome: "failure",
        reason: "session_not_found",
        metadata: {
          hasCookie: Boolean(readOperatorSessionToken(cookieHeader)),
        },
      });
      unauthorized("session_not_found");
    }

    await this.auditService.recordForSession("auth.session_checked", "success", session);

    return { data: session };
  }

  @Post("sign-in")
  @HttpCode(200)
  async signIn(
    @Body() body: unknown,
    @Res({ passthrough: true }) response: HeaderResponse,
  ) {
    const input = parseSignInBody(body);

    if (!input) {
      await this.auditService.record({
        type: "auth.sign_in",
        outcome: "failure",
        reason: "invalid_payload",
      });
      badRequest("invalid_sign_in");
    }

    const result = await createOperatorSessionForCredentials(input.email, input.password);

    if (!result) {
      await this.auditService.record({
        type: "auth.sign_in",
        outcome: "failure",
        actorEmail: input.email.trim().toLowerCase(),
        reason: "invalid_credentials",
      });
      unauthorized("invalid_credentials");
    }

    await this.auditService.recordForSession("auth.sign_in", "success", result.session);

    response.setHeader("Set-Cookie", createSessionCookie(result.token));

    return { data: result.session };
  }

  @Post("sign-out")
  @HttpCode(200)
  async signOut(
    @Headers("cookie") cookieHeader: string | undefined,
    @Res({ passthrough: true }) response: HeaderResponse,
  ) {
    const token = readOperatorSessionToken(cookieHeader);
    const session = await getOperatorSessionByToken(token);

    if (session) {
      await this.auditService.recordForSession("auth.sign_out", "success", session);
    } else {
      await this.auditService.record({
        type: "auth.sign_out",
        outcome: "failure",
        reason: "session_not_found",
        metadata: {
          hasCookie: Boolean(token),
        },
      });
    }

    await clearOperatorSession(token);
    response.setHeader("Set-Cookie", clearSessionCookie());

    return { data: { status: "signed_out" } };
  }
}
