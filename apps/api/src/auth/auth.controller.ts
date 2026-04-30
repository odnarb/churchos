import { Body, Controller, Get, Headers, HttpCode, Post, Res } from "@nestjs/common";

import {
  clearOperatorSession,
  clearSessionCookie,
  createOperatorSessionForCredentials,
  createSessionCookie,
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
  @Get("session")
  async session(@Headers("cookie") cookieHeader?: string) {
    const session = await getOperatorSessionFromRequest(cookieHeader);

    if (!session) {
      unauthorized("session_not_found");
    }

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
      badRequest("invalid_sign_in");
    }

    const result = await createOperatorSessionForCredentials(input.email, input.password);

    if (!result) {
      unauthorized("invalid_credentials");
    }

    response.setHeader("Set-Cookie", createSessionCookie(result.token));

    return { data: result.session };
  }

  @Post("sign-out")
  @HttpCode(200)
  async signOut(
    @Headers("cookie") cookieHeader: string | undefined,
    @Res({ passthrough: true }) response: HeaderResponse,
  ) {
    await clearOperatorSession(readOperatorSessionToken(cookieHeader));
    response.setHeader("Set-Cookie", clearSessionCookie());

    return { data: { status: "signed_out" } };
  }
}
