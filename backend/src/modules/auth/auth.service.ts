import { Injectable, UnauthorizedException } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { compareSync } from "bcryptjs";
import { LoginDto } from "./dto/login.dto";
import { RefreshDto } from "./dto/refresh.dto";
import { UsersService } from "../users/users.service";
import { AuthPayload } from "../../common/types/auth-user";

@Injectable()
export class AuthService {
  private readonly refreshTokenStore = new Map<string, string>();

  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService
  ) {}

  login(dto: LoginDto): { accessToken: string; refreshToken: string } {
    const user = this.usersService.findByEmail(dto.email);
    if (!user || !compareSync(dto.password, user.passwordHash)) {
      throw new UnauthorizedException("Invalid credentials");
    }

    return this.issueTokens({
      sub: user.id,
      email: user.email,
      role: user.role
    });
  }

  refresh(dto: RefreshDto): { accessToken: string; refreshToken: string } {
    let payload: AuthPayload;
    try {
      payload = this.jwtService.verify<AuthPayload>(dto.refreshToken, {
        secret: process.env.JWT_REFRESH_SECRET
      });
    } catch {
      throw new UnauthorizedException("Invalid refresh token");
    }

    const storedToken = this.refreshTokenStore.get(payload.sub);
    if (!storedToken || storedToken !== dto.refreshToken) {
      throw new UnauthorizedException("Refresh token revoked");
    }

    return this.issueTokens({
      sub: payload.sub,
      email: payload.email,
      role: payload.role
    });
  }

  logout(userId?: string): { success: boolean } {
    if (userId) {
      this.refreshTokenStore.delete(userId);
    }
    return { success: true };
  }

  private issueTokens(payload: AuthPayload): { accessToken: string; refreshToken: string } {
    const accessToken = this.jwtService.sign(payload, {
      secret: process.env.JWT_SECRET,
      expiresIn: process.env.JWT_EXPIRES_IN ?? "15m"
    });
    const refreshToken = this.jwtService.sign(payload, {
      secret: process.env.JWT_REFRESH_SECRET,
      expiresIn: process.env.JWT_REFRESH_EXPIRES_IN ?? "7d"
    });

    this.refreshTokenStore.set(payload.sub, refreshToken);

    return { accessToken, refreshToken };
  }
}
