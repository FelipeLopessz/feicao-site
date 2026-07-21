import type { IncomingMessage, ServerResponse } from "node:http";
import type { Plugin } from "vite";
import { handleShippingRequest } from "./shipping-core";

async function readBody(request: IncomingMessage) {
  const chunks: Buffer[] = [];
  for await (const chunk of request) {
    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
  }
  return Buffer.concat(chunks);
}

export function shippingApiPlugin(env: Record<string, string | undefined>): Plugin {
  return {
    name: "feicao-shipping-api",
    configureServer(server) {
      server.middlewares.use("/api/shipping", async (req, res: ServerResponse) => {
        const method = req.method || "GET";
        const body = method === "GET" || method === "HEAD" ? undefined : await readBody(req);
        const headers = new Headers();

        Object.entries(req.headers).forEach(([key, value]) => {
          if (Array.isArray(value)) value.forEach((part) => headers.append(key, part));
          else if (value != null) headers.set(key, value);
        });

        const request = new Request("http://localhost:5173/api/shipping", {
          method,
          headers,
          ...(body && body.length ? { body } : {}),
        });

        const response = await handleShippingRequest(request, env);
        res.statusCode = response.status;
        response.headers.forEach((value, key) => res.setHeader(key, value));
        res.end(Buffer.from(await response.arrayBuffer()));
      });
    },
  };
}
