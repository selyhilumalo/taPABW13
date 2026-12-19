import { Repository } from 'typeorm';
import { Book } from './entities/book.entity.js';
import { Loan } from '../loans/entities/loan.entity.js';
import { CreateBookDto } from './dto/create-book.dto.js';
import { UpdateBookDto } from './dto/update-book.dto.js';
export declare class BooksService {
    private readonly books;
    private readonly loans;
    constructor(books: Repository<Book>, loans: Repository<Loan>);
    private withCoverUrl;
    findAll(q: string | undefined, request: any): Promise<{
        data: Book[];
    }>;
    findOne(id: number, request: any): Promise<{
        data: Book;
    }>;
    create(dto: CreateBookDto, cover: Express.Multer.File | undefined, request: any): Promise<{
        message: string;
        data: Book;
    }>;
    update(id: number, dto: UpdateBookDto, cover: Express.Multer.File | undefined, request: any): Promise<{
        message: string;
        data: Book;
    }>;
    remove(id: number): Promise<{
        message: string;
    }>;
    cover(id: number): Promise<string>;
    private deleteCoverFile;
}
