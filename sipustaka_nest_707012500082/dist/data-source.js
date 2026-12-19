import 'dotenv/config';
import { DataSource } from 'typeorm';
import { User } from './users/entities/user.entity.js';
import { Book } from './books/entities/book.entity.js';
import { Loan } from './loans/entities/loan.entity.js';
import { RevokedToken } from './auth/entities/revoked-token.entity.js';
import { InitialSchema1700000000000 } from './migrations/1700000000000-InitialSchema.js';
export const AppDataSource = new DataSource({
    type: 'mysql',
    host: process.env.DB_HOST ?? '127.0.0.1',
    port: Number(process.env.DB_PORT ?? 3306),
    username: process.env.DB_USERNAME ?? 'root',
    password: process.env.DB_PASSWORD ?? '',
    database: process.env.DB_DATABASE ?? 'sipustaka_nest',
    entities: [User, Book, Loan, RevokedToken],
    migrations: [InitialSchema1700000000000],
    synchronize: false,
});
//# sourceMappingURL=data-source.js.map