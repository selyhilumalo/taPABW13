import { CanActivate, ExecutionContext } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Repository } from 'typeorm';
import { RevokedToken } from './entities/revoked-token.entity.js';
export declare class JwtAuthGuard implements CanActivate {
    private readonly jwt;
    private readonly revoked;
    constructor(jwt: JwtService, revoked: Repository<RevokedToken>);
    canActivate(context: ExecutionContext): Promise<boolean>;
}
