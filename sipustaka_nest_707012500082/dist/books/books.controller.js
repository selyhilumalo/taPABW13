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
import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, ParseIntPipe, Patch, Post, Put, Query, Req, Res, UploadedFile, UseGuards, UseInterceptors } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { randomUUID } from 'crypto';
import { mkdirSync } from 'fs';
import { extname, isAbsolute, join } from 'path';
import { UnprocessableEntityException } from '@nestjs/common';
import { BooksService } from './books.service.js';
import { CreateBookDto } from './dto/create-book.dto.js';
import { UpdateBookDto } from './dto/update-book.dto.js';
import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';
const coverStorage = diskStorage({
    destination: (_req, _file, callback) => {
        const destination = join(process.cwd(), 'storage', 'covers');
        mkdirSync(destination, { recursive: true });
        callback(null, destination);
    },
    filename: (_req, file, callback) => callback(null, `${randomUUID()}${extname(file.originalname).toLowerCase()}`),
});
function coverFilter(_req, file, callback) {
    const allowed = ['image/jpeg', 'image/png'];
    callback(allowed.includes(file.mimetype) ? null : new UnprocessableEntityException({
        message: 'Data yang diberikan tidak valid.',
        errors: { cover: ['Sampul harus berformat jpg, jpeg, atau png.'] },
    }), allowed.includes(file.mimetype));
}
let BooksController = class BooksController {
    books;
    constructor(books) {
        this.books = books;
    }
    findAll(q, request) {
        return this.books.findAll(q, request);
    }
    findOne(id, request) {
        return this.books.findOne(id, request);
    }
    async cover(id, response) {
        const file = await this.books.cover(id);
        response.sendFile(isAbsolute(file) ? file : join(process.cwd(), file));
    }
    create(dto, cover, request) {
        return this.books.create(dto, cover, request);
    }
    update(id, dto, cover, request) {
        return this.books.update(id, dto, cover, request);
    }
    patch(id, dto, cover, request) {
        return this.books.update(id, dto, cover, request);
    }
    updateByPost(id, dto, cover, request) {
        return this.books.update(id, dto, cover, request);
    }
    remove(id) {
        return this.books.remove(id);
    }
};
__decorate([
    Get(),
    __param(0, Query('q')),
    __param(1, Req()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", void 0)
], BooksController.prototype, "findAll", null);
__decorate([
    Get(':id'),
    __param(0, Param('id', ParseIntPipe)),
    __param(1, Req()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object]),
    __metadata("design:returntype", void 0)
], BooksController.prototype, "findOne", null);
__decorate([
    Get(':id/cover'),
    __param(0, Param('id', ParseIntPipe)),
    __param(1, Res()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object]),
    __metadata("design:returntype", Promise)
], BooksController.prototype, "cover", null);
__decorate([
    Post(),
    UseGuards(JwtAuthGuard),
    UseInterceptors(FileInterceptor('cover', { storage: coverStorage, limits: { fileSize: 2 * 1024 * 1024 }, fileFilter: coverFilter })),
    __param(0, Body()),
    __param(1, UploadedFile()),
    __param(2, Req()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CreateBookDto, Object, Object]),
    __metadata("design:returntype", void 0)
], BooksController.prototype, "create", null);
__decorate([
    Put(':id'),
    UseGuards(JwtAuthGuard),
    UseInterceptors(FileInterceptor('cover', { storage: coverStorage, limits: { fileSize: 2 * 1024 * 1024 }, fileFilter: coverFilter })),
    __param(0, Param('id', ParseIntPipe)),
    __param(1, Body()),
    __param(2, UploadedFile()),
    __param(3, Req()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, UpdateBookDto, Object, Object]),
    __metadata("design:returntype", void 0)
], BooksController.prototype, "update", null);
__decorate([
    Patch(':id'),
    UseGuards(JwtAuthGuard),
    UseInterceptors(FileInterceptor('cover', { storage: coverStorage, limits: { fileSize: 2 * 1024 * 1024 }, fileFilter: coverFilter })),
    __param(0, Param('id', ParseIntPipe)),
    __param(1, Body()),
    __param(2, UploadedFile()),
    __param(3, Req()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, UpdateBookDto, Object, Object]),
    __metadata("design:returntype", void 0)
], BooksController.prototype, "patch", null);
__decorate([
    Post(':id'),
    HttpCode(HttpStatus.OK),
    UseGuards(JwtAuthGuard),
    UseInterceptors(FileInterceptor('cover', { storage: coverStorage, limits: { fileSize: 2 * 1024 * 1024 }, fileFilter: coverFilter })),
    __param(0, Param('id', ParseIntPipe)),
    __param(1, Body()),
    __param(2, UploadedFile()),
    __param(3, Req()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, UpdateBookDto, Object, Object]),
    __metadata("design:returntype", void 0)
], BooksController.prototype, "updateByPost", null);
__decorate([
    Delete(':id'),
    UseGuards(JwtAuthGuard),
    __param(0, Param('id', ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], BooksController.prototype, "remove", null);
BooksController = __decorate([
    Controller('books'),
    __metadata("design:paramtypes", [BooksService])
], BooksController);
export { BooksController };
//# sourceMappingURL=books.controller.js.map