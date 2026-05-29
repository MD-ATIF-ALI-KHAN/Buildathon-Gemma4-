import { Injectable, NestMiddleware } from "@nestjs/common";
import { randomUUID } from "crypto";

@Injectable()
export class RequestIdMiddleware implements NestMiddleware {
  use(req: { headers: Record<string, string | string[]>; requestId?: string }, res: { setHeader: (key: string, value: string) => void }, next: () => void): void {
    const headerValue = req.headers["x-request-id"];
    const requestId = Array.isArray(headerValue)
      ? headerValue[0]
      : headerValue ?? randomUUID();

    req.requestId = requestId;
    res.setHeader("x-request-id", requestId);
    next();
  }
}
