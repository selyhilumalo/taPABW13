var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { RevokedToken } from './entities/revoked-token.entity.js';
let JwtAuthGuard = class JwtAuthGuard {
    jwt;
    revoked;
    constructor(jwt, revoked) {
        this.jwt = jwt;
        this.revoked = revoked;
    }
    async canActivate(context) {
        const request = context.switchToHttp().getRequest();
        const authorization = request.headers.authorization;
        if (!authorization?.startsWith('Bearer ')) {
            throw new UnauthorizedException({ message: 'Unauthenticated.' });
        }
        try {
            const token = authorization.slice(7);
            const payload = await this.jwt.verifyAsync(token);
            if (!payload.jti)
                throw new Error();
            const revoked = await this.revoked.findOne({ where: { jti: payload.jti } });
            if (revoked)
                throw new Error();
            request.user = { id: payload.sub, name: payload.name, email: payload.email };
            request.accessToken = token;
            request.jwtPayload = payload;
            return true;
        }
        catch {
            throw new UnauthorizedException({ message: 'Unauthenticated.' });
        }
    }
};
JwtAuthGuard = __decorate([
    Injectable(),
    __param(1, InjectRepository(RevokedToken)),
    __metadata("design:paramtypes", [JwtService,
        Repository])
], JwtAuthGuard);
export { JwtAuthGuard };
//# sourceMappingURL=jwt-auth.guard.js.map