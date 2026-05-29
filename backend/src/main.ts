import "reflect-metadata";
import { NestFactory } from "@nestjs/core";
import { Logger, ValidationPipe } from "@nestjs/common";
import { AppModule } from "./app.module";
import { configEnv } from "./config/env";
import { HttpExceptionFilter } from "./common/filters/http-exception.filter";
import { RequestIdMiddleware } from "./common/middleware/request-id.middleware";

async function bootstrap(): Promise<void> {
  configEnv();

  const app = await NestFactory.create(AppModule);
  const logger = new Logger("HTTP");
  app.setGlobalPrefix("api");
  app.use(new RequestIdMiddleware().use);
  app.use((req, _res, next) => {
    const requestId = req.requestId ?? "unknown";
    logger.log(`${req.method} ${req.url} requestId=${requestId}`);
    next();
  });
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true
    })
  );
  app.useGlobalFilters(new HttpExceptionFilter());

  const port = Number(process.env.PORT ?? 4000);
  await app.listen(port);
}

bootstrap();
