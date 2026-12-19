var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import { Book } from '../../books/entities/book.entity.js';
import { User } from '../../users/entities/user.entity.js';
let Loan = class Loan {
    id;
    book_id;
    user_id;
    tanggal_pinjam;
    tanggal_kembali;
    status;
    created_at;
    updated_at;
    book;
    user;
};
__decorate([
    PrimaryGeneratedColumn(),
    __metadata("design:type", Number)
], Loan.prototype, "id", void 0);
__decorate([
    Column({ name: 'book_id' }),
    __metadata("design:type", Number)
], Loan.prototype, "book_id", void 0);
__decorate([
    Column({ name: 'user_id' }),
    __metadata("design:type", Number)
], Loan.prototype, "user_id", void 0);
__decorate([
    Column({ type: 'date' }),
    __metadata("design:type", String)
], Loan.prototype, "tanggal_pinjam", void 0);
__decorate([
    Column({ type: 'date', nullable: true }),
    __metadata("design:type", Object)
], Loan.prototype, "tanggal_kembali", void 0);
__decorate([
    Column({ type: 'enum', enum: ['Dipinjam', 'Dikembalikan'], default: 'Dipinjam' }),
    __metadata("design:type", String)
], Loan.prototype, "status", void 0);
__decorate([
    CreateDateColumn({ name: 'created_at' }),
    __metadata("design:type", Date)
], Loan.prototype, "created_at", void 0);
__decorate([
    UpdateDateColumn({ name: 'updated_at' }),
    __metadata("design:type", Date)
], Loan.prototype, "updated_at", void 0);
__decorate([
    ManyToOne(() => Book, { onDelete: 'RESTRICT' }),
    JoinColumn({ name: 'book_id' }),
    __metadata("design:type", Book)
], Loan.prototype, "book", void 0);
__decorate([
    ManyToOne(() => User, { onDelete: 'RESTRICT' }),
    JoinColumn({ name: 'user_id' }),
    __metadata("design:type", User)
], Loan.prototype, "user", void 0);
Loan = __decorate([
    Entity('loans')
], Loan);
export { Loan };
//# sourceMappingURL=loan.entity.js.map