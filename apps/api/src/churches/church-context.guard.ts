import { CanActivate, ExecutionContext, Injectable } from "@nestjs/common";

import { getOperatorSessionFromRequest } from "../auth/sessionStore.js";
import { getChurchId } from "../data/store.js";
import { notFound, unauthorized } from "../httpErrors.js";

type RequestWithContext = {
  headers?: Record<string, string | string[] | undefined>;
  params?: Record<string, string | undefined>;
  operatorSession?: unknown;
};

@Injectable()
export class ChurchContextGuard implements CanActivate {
  async canActivate(context: ExecutionContext) {
    const request = context.switchToHttp().getRequest<RequestWithContext>();
    const rawCookie = request.headers?.cookie;
    const cookieHeader = Array.isArray(rawCookie) ? rawCookie.join("; ") : rawCookie;
    const session = await getOperatorSessionFromRequest(cookieHeader);

    if (!session) {
      unauthorized("unauthorized", "Operator session required.");
    }

    request.operatorSession = session;

    const requestedChurchId = request.params?.churchId;
    const churchId = await getChurchId();

    if (requestedChurchId !== churchId) {
      notFound("church_not_found", `No mock church found for ${requestedChurchId}.`);
    }

    return true;
  }
}
