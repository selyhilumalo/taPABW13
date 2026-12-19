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
import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { unlink } from 'fs/promises';
import { existsSync } from 'fs';
import { Book } from './entities/book.entity.js';
import { Loan } from '../loans/entities/loan.entity.js';
let BooksService = class BooksService {
    books;
    loans;
    constructor(books, loans) {
        this.books = books;
        this.loans = loans;
    }
    withCoverUrl(book, request) {
        const host = request?.headers?.host ?? '127.0.0.1:8000';
        const protocol = request?.protocol ?? 'http';
        const result = { ...book };
        result.cover_url = book.cover ? `${protocol}://${host}/api/books/${book.id}/cover` : null;
        delete result.cover;
        return result;
    }
    async findAll(q, request) {
        let query = this.books.createQueryBuilder('book').orderBy('book.id', 'ASC');
        if (q?.trim()) {
            const term = `%${q.trim()}%`;
            query = query.where('book.judul LIKE :term OR book.penulis LIKE :term OR book.penerbit LIKE :term', { term });
        }
        const books = await query.getMany();
        return { data: books.map((book) => this.withCoverUrl(book, request)) };
    }
    async findOne(id, request) {
        const book = await this.books.findOne({ where: { id } });
        if (!book)
            throw new NotFoundException({ message: 'Data tidak ditemukan.' });
        return { data: this.withCoverUrl(book, request) };
    }
    async create(dto, cover, request) {
        const book = this.books.create({ ...dto, cover: cover ? cover.path : null });
        await this.books.save(book);
        return { message: 'Buku berhasil ditambahkan.', data: this.withCoverUrl(book, request) };
    }
    async update(id, dto, cover, request) {
        const book = await this.books.findOne({ where: { id } });
        if (!book)
            throw new NotFoundException({ message: 'Data tidak ditemukan.' });
        const oldCover = book.cover;
        Object.assign(book, dto);
        if (cover)
            book.cover = cover.path;
        await this.books.save(book);
        if (cover)
            await this.deleteCoverFile(oldCover);
        return { message: 'Buku berhasil diperbarui.', data: this.withCoverUrl(book, request) };
    }
    async remove(id) {
        const book = await this.books.findOne({ where: { id } });
        if (!book)
            throw new NotFoundException({ message: 'Data tidak ditemukan.' });
        const loanCount = await this.loans.count({ where: { book_id: id } });
        if (loanCount > 0) {
            throw new ConflictException({ message: 'Data tidak dapat dihapus karena masih memiliki peminjaman.' });
        }
        await this.deleteCoverFile(book.cover);
        await this.books.remove(book);
        return { message: 'Buku berhasil dihapus.' };
    }
    async cover(id) {
        const book = await this.books.findOne({ where: { id } });
        if (!book)
            throw new NotFoundException({ message: 'Data tidak ditemukan.' });
        if (!book.cover || !existsSync(book.cover)) {
            throw new NotFoundException({ message: 'Sampul tidak ditemukan.' });
        }
        return book.cover;
    }
    async deleteCoverFile(path) {
        if (path && existsSync(path))
            await unlink(path);
    }
};
BooksService = __decorate([
    Injectable(),
    __param(0, InjectRepository(Book)),
    __param(1, InjectRepository(Loan)),
    __metadata("design:paramtypes", [Repository,
        Repository])
], BooksService);
export { BooksService };
//# sourceMappingURL=books.service.js.map