import { Injectable } from "@nestjs/common";

@Injectable()
export class AnalyticsService {
  getOverview() {
    return { metrics: [] };
  }
}
