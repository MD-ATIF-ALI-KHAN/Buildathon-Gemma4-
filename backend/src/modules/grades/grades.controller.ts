import { Controller, Get } from "@nestjs/common";
import { GradesService } from "./grades.service";

@Controller("grades")
export class GradesController {
  constructor(private readonly gradesService: GradesService) {}

  @Get()
  list() {
    return this.gradesService.list();
  }
}
