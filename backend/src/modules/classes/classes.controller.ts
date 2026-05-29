import { Controller, Get } from "@nestjs/common";
import { ClassesService } from "./classes.service";

@Controller("classes")
export class ClassesController {
  constructor(private readonly classesService: ClassesService) {}

  @Get()
  list() {
    return this.classesService.list();
  }
}
