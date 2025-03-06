import { Injectable, Logger, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UserService } from '../user/user.service';

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name, { timestamp: true });

  constructor(
    private readonly usersService: UserService,
    private readonly jwtService: JwtService,
  ) {}

  async login(email: string, password: string) {
    const user = await this.usersService.user({ email });

    this.logger.log('Attempting to login user...', user);

    // TODO: hash password
    if (user?.password !== password) {
      this.logger.log('User password is incorrect, throwing error...', {
        user,
      });
      throw new UnauthorizedException();
    }

    const payload = { userId: user.id, username: user.name };
    this.logger.log('User logged in successfully.', payload);

    return {
      access_token: await this.jwtService.signAsync(payload),
    };
  }
}
