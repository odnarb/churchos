interface InvokeRouterOptions {
  body?: unknown;
  headers?: Record<string, string>;
  method: string;
  params?: Record<string, string>;
  url: string;
}

interface RouterInvocationResult {
  body: unknown;
  headers: Record<string, string | string[]>;
  locals: Record<string, unknown>;
  statusCode: number;
}

export async function invokeRouter(
  router: unknown,
  options: InvokeRouterOptions,
): Promise<RouterInvocationResult> {
  return new Promise((resolve, reject) => {
    let settled = false;
    const timeout = setTimeout(() => {
      if (!settled) {
        settled = true;
        reject(new Error(`Router invocation timed out for ${options.method} ${options.url}`));
      }
    }, 1000);

    const finish = (result: RouterInvocationResult) => {
      if (settled) {
        return;
      }

      settled = true;
      clearTimeout(timeout);
      resolve(result);
    };

    const headers = Object.fromEntries(
      Object.entries(options.headers ?? {}).map(([key, value]) => [key.toLowerCase(), value]),
    );

    const req = {
      body: options.body,
      get(name: string) {
        return headers[name.toLowerCase()];
      },
      headers,
      method: options.method,
      originalUrl: options.url,
      params: options.params ?? {},
      path: options.url,
      query: {},
      url: options.url,
    } as const;

    const res = {
      body: undefined as unknown,
      getHeader(name: string) {
        return this.headers[name.toLowerCase()];
      },
      header(name: string, value: string) {
        this.headers[name.toLowerCase()] = value;
        return this;
      },
      headers: {} as Record<string, string | string[]>,
      json(body: unknown) {
        this.body = body;
        finish({
          body,
          headers: this.headers,
          locals: this.locals,
          statusCode: this.statusCode,
        });
        return this;
      },
      locals: {} as Record<string, unknown>,
      send(body: unknown) {
        this.body = body;
        finish({
          body,
          headers: this.headers,
          locals: this.locals,
          statusCode: this.statusCode,
        });
        return this;
      },
      sendStatus(code: number) {
        this.statusCode = code;
        finish({
          body: this.body,
          headers: this.headers,
          locals: this.locals,
          statusCode: this.statusCode,
        });
        return this;
      },
      setHeader(name: string, value: string | string[]) {
        this.headers[name.toLowerCase()] = value;
      },
      status(code: number) {
        this.statusCode = code;
        return this;
      },
      statusCode: 200,
    };

    (router as { handle: (req: unknown, res: unknown, next: (error?: unknown) => void) => void }).handle(
      req as never,
      res as never,
      (error?: unknown) => {
      if (error) {
        clearTimeout(timeout);
        reject(error);
        return;
      }

      finish({
        body: res.body,
        headers: res.headers,
        locals: res.locals,
        statusCode: res.statusCode,
      });
      },
    );
  });
}
