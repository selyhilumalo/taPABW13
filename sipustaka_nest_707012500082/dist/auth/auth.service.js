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
import * as bcrypt from 'bcrypt';
import { Injectable, UnauthorizedException, UnprocessableEntityException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { randomUUID } from 'crypto';
import { Repository } from 'typeorm';
import { User } from '../users/entities/user.entity.js';
import { RevokedToken } from './entities/revoked-token.entity.js';
let AuthService = class AuthService {
    users;
    revoked;
    jwt;
    constructor(users, revoked, jwt) {
        this.users = users;
        this.revoked = revoked;
        this.jwt = jwt;
    }
    publicUser(user) {
        return { id: user.id, name: user.name, email: user.email };
    }
    async issueToken(user) {
        const jti = randomUUID();
        const token = await this.jwt.signAsync({ sub: user.id, name: user.name, email: user.email }, { jwtid: jti });
        return { token, jti };
    }
    async register(dto) {
        const exists = await this.users.findOne({ where: { email: dto.email } });
        if (exists) {
            throw new UnprocessableEntityException({ message: 'Data yang diberikan tidak valid.', errors: { email: ['Email sudah terdaftar.'] } });
        }
        const user = this.users.create({
            name: dto.name,
            email: dto.email,
            password: await bcrypt.hash(dto.password, 10),
        });
        await this.users.save(user);
        const issued = await this.issueToken(user);
        return { message: 'Registrasi berhasil.', user: this.publicUser(user), token: issued.token };
    }
    async login(dto) {
        const user = await this.users
            .createQueryBuilder('user')
            .addSelect('user.password')
            .where('user.email = :email', { email: dto.email })
            .getOne();
        if (!user || !(await bcrypt.compare(dto.password, user.password))) {
            throw new UnauthorizedException({ message: 'Email atau password salah.' });
        }
        const issued = await this.issueToken(user);
        return { message: 'Login berhasil.', user: this.publicUser(user), token: issued.token };
    }
    async logout(request) {
        const payload = request.jwtPayload;
        const expiresAt = new Date((payload.exp ?? 0) * 1000);
        await this.revoked.save(this.revoked.create({ jti: payload.jti, expires_at: expiresAt }));
        return { message: 'Logout berhasil. Token sudah dihapus.' };
    }
    me(request) {
        return request.user;
    }
};
AuthService = __decorate([
    Injectable(),
    __param(0, InjectRepository(User)),
    __param(1, InjectRepository(RevokedToken)),
    __metadata("design:paramtypes", [Repository,
        Repository,
        JwtService])
], AuthService);
export { AuthService };
//# sourceMappingURL=auth.service.js.map