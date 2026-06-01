import { HttpException, HttpStatus } from "@nestjs/common";

export function badRequest(error: string, message?: string): never {
  throw new HttpException(
    message ? { error, message } : { error },
    HttpStatus.BAD_REQUEST,
  );
}

export function notFound(error: string, message?: string): never {
  throw new HttpException(
    message ? { error, message } : { error },
    HttpStatus.NOT_FOUND,
  );
}

export function forbidden(error: string, message?: string): never {
  throw new HttpException(
    message ? { error, message } : { error },
    HttpStatus.FORBIDDEN,
  );
}

export function unauthorized(error: string, message?: string): never {
  throw new HttpException(
    message ? { error, message } : { error },
    HttpStatus.UNAUTHORIZED,
  );
}
