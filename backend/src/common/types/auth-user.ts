import { UserRole } from "../constants/roles";

export interface AuthUser {
  id: string;
  email: string;
  role: UserRole;
}

export interface AuthPayload {
  sub: string;
  email: string;
  role: UserRole;
}
