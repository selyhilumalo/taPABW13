import * as bcrypt from 'bcrypt';
import { Injectable, UnauthorizedException, UnprocessableEntityException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { randomUUID } from 'crypto';
import { Repository } from 'typeorm';
import { User } from '../users/entities/user.entity.js';
import { RevokedToken } from './entities/revoked-token.entity.js';
import { RegisterDto } from './dto/register.dto.js';
import { LoginDto } from './dto/login.dto.js';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User) private readonly users: Repository<User>,
    @InjectRepository(RevokedToken) private readonly revoked: Repository<RevokedToken>,
    private readonly jwt: JwtService,
  ) {}

  private publicUser(user: User) {
    return { id: user.id, name: user.name, email: user.email };
  }

  private async issueToken(user: User) {
    const jti = randomUUID();
    const token = await this.jwt.signAsync(
      { sub: user.id, name: user.name, email: user.email },
      { jwtid: jti },
    );
    return { token, jti };
  }

  async register(dto: RegisterDto) {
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

  async login(dto: LoginDto) {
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

  async logout(request: any) {
    const payload = request.jwtPayload;
    const expiresAt = new Date((payload.exp ?? 0) * 1000);
    await this.revoked.save(this.revoked.create({ jti: payload.jti, expires_at: expiresAt }));
    return { message: 'Logout berhasil. Token sudah dihapus.' };
  }

  me(request: any) {
    return request.user;
  }
}
