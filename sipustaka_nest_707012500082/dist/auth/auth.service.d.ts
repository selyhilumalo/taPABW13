import { JwtService } from '@nestjs/jwt';
import { Repository } from 'typeorm';
import { User } from '../users/entities/user.entity.js';
import { RevokedToken } from './entities/revoked-token.entity.js';
import { RegisterDto } from './dto/register.dto.js';
import { LoginDto } from './dto/login.dto.js';
export declare class AuthService {
    private readonly users;
    private readonly revoked;
    private readonly jwt;
    constructor(users: Repository<User>, revoked: Repository<RevokedToken>, jwt: JwtService);
    private publicUser;
    private issueToken;
    register(dto: RegisterDto): Promise<{
        message: string;
        user: {
            id: number;
            name: string;
            email: string;
        };
        token: string;
    }>;
    login(dto: LoginDto): Promise<{
        message: string;
        user: {
            id: number;
            name: string;
            email: string;
        };
        token: string;
    }>;
    logout(request: any): Promise<{
        message: string;
    }>;
    me(request: any): any;
}
