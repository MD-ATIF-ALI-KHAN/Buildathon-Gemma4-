import { Injectable } from "@nestjs/common";

@Injectable()
export class AiService {
  summarize() {
    return { summary: "" };
  }
}
