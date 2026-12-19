import type { Response } from 'express';
import { BooksService } from './books.service.js';
import { CreateBookDto } from './dto/create-book.dto.js';
import { UpdateBookDto } from './dto/update-book.dto.js';
export declare class BooksController {
    private readonly books;
    constructor(books: BooksService);
    findAll(q: string | undefined, request: any): Promise<{
        data: import("./entities/book.entity.js").Book[];
    }>;
    findOne(id: number, request: any): Promise<{
        data: import("./entities/book.entity.js").Book;
    }>;
    cover(id: number, response: Response): Promise<void>;
    create(dto: CreateBookDto, cover: Express.Multer.File | undefined, request: any): Promise<{
        message: string;
        data: import("./entities/book.entity.js").Book;
    }>;
    update(id: number, dto: UpdateBookDto, cover: Express.Multer.File | undefined, request: any): Promise<{
        message: string;
        data: import("./entities/book.entity.js").Book;
    }>;
    patch(id: number, dto: UpdateBookDto, cover: Express.Multer.File | undefined, request: any): Promise<{
        message: string;
        data: import("./entities/book.entity.js").Book;
    }>;
    updateByPost(id: number, dto: UpdateBookDto, cover: Express.Multer.File | undefined, request: any): Promise<{
        message: string;
        data: import("./entities/book.entity.js").Book;
    }>;
    remove(id: number): Promise<{
        message: string;
    }>;
}
