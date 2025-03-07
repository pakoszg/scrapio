import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UserService } from '../user/user.service';
import { DatabaseLogger } from '../logger/logger.service';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UserService,
    private readonly jwtService: JwtService,
    private readonly logger: DatabaseLogger,
  ) {
    this.logger.setContext(AuthService.name);
  }

  async login(email: string, password: string) {
    const user = await this.usersService.user({ email });

    this.logger.log('Attempting to login user...', JSON.stringify(user));

    // TODO: hash password
    if (user?.password !== password) {
      this.logger.log('User password is incorrect, throwing error...');
      throw new UnauthorizedException();
    }

    const payload = { userId: user.id, username: user.name };
    this.logger.log('User logged in successfully.', JSON.stringify(payload));

    return {
      access_token: await this.jwtService.signAsync(payload),
    };
  }
}
