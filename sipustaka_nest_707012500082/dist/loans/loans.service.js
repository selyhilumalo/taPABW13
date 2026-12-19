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
import { ForbiddenException, Injectable, NotFoundException, UnprocessableEntityException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Book } from '../books/entities/book.entity.js';
import { Loan } from './entities/loan.entity.js';
let LoansService = class LoansService {
    loans;
    books;
    constructor(loans, books) {
        this.loans = loans;
        this.books = books;
    }
    validateDates(pinjam, kembali) {
        if (kembali && kembali < pinjam) {
            throw new UnprocessableEntityException({
                message: 'Data yang diberikan tidak valid.',
                errors: { tanggal_kembali: ['Tanggal kembali tidak boleh sebelum tanggal pinjam.'] },
            });
        }
    }
    async findAll(userId) {
        const loans = await this.loans.find({
            where: { user_id: userId },
            relations: { book: true, user: true },
            order: { id: 'DESC' },
            select: {
                id: true, book_id: true, user_id: true, tanggal_pinjam: true, tanggal_kembali: true,
                status: true, created_at: true, updated_at: true,
                book: { id: true, judul: true },
                user: { id: true, name: true },
            },
        });
        return { data: loans };
    }
    async findOne(id, userId) {
        const loan = await this.loans.findOne({ where: { id }, relations: { book: true, user: true } });
        if (!loan)
            throw new NotFoundException({ message: 'Data tidak ditemukan.' });
        if (loan.user_id !== userId) {
            throw new ForbiddenException({ message: 'Anda hanya boleh melihat peminjaman milik sendiri.' });
        }
        return { data: loan };
    }
    async create(dto, userId) {
        const book = await this.books.findOne({ where: { id: dto.book_id } });
        if (!book)
            throw new UnprocessableEntityException({ message: 'Data yang diberikan tidak valid.', errors: { book_id: ['Buku tidak ditemukan.'] } });
        if (book.stok < 1)
            throw new UnprocessableEntityException({ message: 'Data yang diberikan tidak valid.', errors: { book_id: ['Stok buku tidak tersedia.'] } });
        this.validateDates(dto.tanggal_pinjam, dto.tanggal_kembali);
        const loan = this.loans.create({
            book_id: dto.book_id,
            user_id: userId,
            tanggal_pinjam: dto.tanggal_pinjam,
            tanggal_kembali: dto.tanggal_kembali ?? null,
            status: dto.status ?? 'Dipinjam',
        });
        await this.loans.save(loan);
        return { message: 'Peminjaman berhasil dicatat.', data: await this.loans.findOne({ where: { id: loan.id }, relations: { book: true, user: true } }) };
    }
    async update(id, dto, userId) {
        const loan = await this.loans.findOne({ where: { id }, relations: { book: true, user: true } });
        if (!loan)
            throw new NotFoundException({ message: 'Data tidak ditemukan.' });
        if (loan.user_id !== userId) {
            throw new ForbiddenException({ message: 'Anda hanya boleh mengubah peminjaman milik sendiri.' });
        }
        if (dto.book_id) {
            const book = await this.books.findOne({ where: { id: dto.book_id } });
            if (!book)
                throw new UnprocessableEntityException({ message: 'Data yang diberikan tidak valid.', errors: { book_id: ['Buku tidak ditemukan.'] } });
        }
        const pinjam = dto.tanggal_pinjam ?? loan.tanggal_pinjam;
        const kembali = dto.tanggal_kembali !== undefined ? dto.tanggal_kembali : loan.tanggal_kembali;
        this.validateDates(pinjam, kembali);
        Object.assign(loan, dto);
        await this.loans.save(loan);
        return { message: 'Peminjaman berhasil diperbarui.', data: await this.loans.findOne({ where: { id }, relations: { book: true, user: true } }) };
    }
    async remove(id, userId) {
        const loan = await this.loans.findOne({ where: { id } });
        if (!loan)
            throw new NotFoundException({ message: 'Data tidak ditemukan.' });
        if (loan.user_id !== userId) {
            throw new ForbiddenException({ message: 'Anda hanya boleh menghapus peminjaman milik sendiri.' });
        }
        await this.loans.remove(loan);
        return { message: 'Peminjaman berhasil dihapus.' };
    }
};
LoansService = __decorate([
    Injectable(),
    __param(0, InjectRepository(Loan)),
    __param(1, InjectRepository(Book)),
    __metadata("design:paramtypes", [Repository,
        Repository])
], LoansService);
export { LoansService };
//# sourceMappingURL=loans.service.js.map