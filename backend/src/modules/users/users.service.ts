import { Injectable, NotFoundException } from "@nestjs/common";
import { hashSync } from "bcryptjs";
import { UserRole } from "../../common/constants/roles";

type UserRecord = {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  passwordHash: string;
  consentGiven: boolean;
};

@Injectable()
export class UsersService {
  private readonly users: UserRecord[] = [
    {
      id: "u_teacher_1",
      name: "Teacher One",
      email: "teacher@example.com",
      role: UserRole.Teacher,
      passwordHash: hashSync("password123", 10),
      consentGiven: true
    },
    {
      id: "u_student_1",
      name: "Student One",
      email: "student@example.com",
      role: UserRole.Student,
      passwordHash: hashSync("password123", 10),
      consentGiven: true
    },
    {
      id: "u_parent_1",
      name: "Parent One",
      email: "parent@example.com",
      role: UserRole.Parent,
      passwordHash: hashSync("password123", 10),
      consentGiven: true
    },
    {
      id: "u_principal_1",
      name: "Principal One",
      email: "principal@example.com",
      role: UserRole.Principal,
      passwordHash: hashSync("password123", 10),
      consentGiven: true
    }
  ];

  findByEmail(email: string): UserRecord | undefined {
    return this.users.find((user) => user.email.toLowerCase() === email.toLowerCase());
  }

  findById(id: string): UserRecord | undefined {
    return this.users.find((user) => user.id === id);
  }

  getMe(userId: string) {
    const user = this.findById(userId);
    if (!user) {
      throw new NotFoundException("User not found");
    }

    return {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      consentGiven: user.consentGiven
    };
  }
}
