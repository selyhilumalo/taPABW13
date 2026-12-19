import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { RevokedToken } from './entities/revoked-token.entity.js';

@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(
    private readonly jwt: JwtService,
    @InjectRepository(RevokedToken) private readonly revoked: Repository<RevokedToken>,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const authorization = request.headers.authorization;
    if (!authorization?.startsWith('Bearer ')) {
      throw new UnauthorizedException({ message: 'Unauthenticated.' });
    }
    try {
      const token = authorization.slice(7);
      const payload = await this.jwt.verifyAsync(token);
      if (!payload.jti) throw new Error();
      const revoked = await this.revoked.findOne({ where: { jti: payload.jti } });
      if (revoked) throw new Error();
      request.user = { id: payload.sub, name: payload.name, email: payload.email };
      request.accessToken = token;
      request.jwtPayload = payload;
      return true;
    } catch {
      throw new UnauthorizedException({ message: 'Unauthenticated.' });
    }
  }
}
