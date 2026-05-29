import { Module } from "@nestjs/common";
import { DatabaseModule } from "./database/database.module";
import { AuthModule } from "./modules/auth/auth.module";
import { UsersModule } from "./modules/users/users.module";
import { SchoolsModule } from "./modules/schools/schools.module";
import { ClassesModule } from "./modules/classes/classes.module";
import { ContentModule } from "./modules/content/content.module";
import { AssignmentsModule } from "./modules/assignments/assignments.module";
import { AttendanceModule } from "./modules/attendance/attendance.module";
import { GradesModule } from "./modules/grades/grades.module";
import { AnalyticsModule } from "./modules/analytics/analytics.module";
import { NotificationsModule } from "./modules/notifications/notifications.module";
import { AiModule } from "./modules/ai/ai.module";

@Module({
  imports: [
    DatabaseModule,
    AuthModule,
    UsersModule,
    SchoolsModule,
    ClassesModule,
    ContentModule,
    AssignmentsModule,
    AttendanceModule,
    GradesModule,
    AnalyticsModule,
    NotificationsModule,
    AiModule
  ]
})
export class AppModule {}
