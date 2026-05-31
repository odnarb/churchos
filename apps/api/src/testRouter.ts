import { createApp } from "./app.js";

interface InvokeAppOptions {
  body?: unknown;
  headers?: Record<string, string>;
  method: string;
  url: string;
}

interface AppInvocationResult {
  body: unknown;
  headers: Record<string, string | string[]>;
  statusCode: number;
}

export async function invokeApp(options: InvokeAppOptions): Promise<AppInvocationResult> {
  const app = await createApp({ bodyParser: false });
  await app.init();

  try {
    return await new Promise((resolve, reject) => {
      let settled = false;
      const timeout = setTimeout(() => {
        if (!settled) {
          settled = true;
          reject(new Error(`App invocation timed out for ${options.method} ${options.url}`));
        }
      }, 1000);

      const finish = (result: AppInvocationResult) => {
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
        params: {},
        path: options.url,
        query: {},
        url: options.url,
      };

      const res = {
        body: undefined as unknown,
        getHeader(name: string) {
          return this.headers[name.toLowerCase()];
        },
        getHeaderNames() {
          return Object.keys(this.headers);
        },
        headers: {} as Record<string, string | string[]>,
        locals: {} as Record<string, unknown>,
        setHeader(name: string, value: string | string[]) {
          this.headers[name.toLowerCase()] = value;
          return this;
        },
        statusCode: 200,
        end(chunk?: unknown) {
          const bodyText = typeof chunk === "string" || Buffer.isBuffer(chunk)
            ? chunk.toString()
            : "";

          this.body = bodyText.length > 0 ? JSON.parse(bodyText) : undefined;
          finish({
            body: this.body,
            headers: this.headers,
            statusCode: this.statusCode,
          });
          return this;
        },
      };

      const expressApp = app.getHttpAdapter().getInstance() as {
        handle: (req: unknown, res: unknown, next: (error?: unknown) => void) => void;
      };

      expressApp.handle(req, res, (error?: unknown) => {
        if (error) {
          clearTimeout(timeout);
          reject(error);
        }
      });
    });
  } finally {
    await app.close();
  }
}
