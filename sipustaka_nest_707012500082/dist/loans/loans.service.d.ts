import { Repository } from 'typeorm';
import { Book } from '../books/entities/book.entity.js';
import { Loan } from './entities/loan.entity.js';
import { CreateLoanDto } from './dto/create-loan.dto.js';
import { UpdateLoanDto } from './dto/update-loan.dto.js';
export declare class LoansService {
    private readonly loans;
    private readonly books;
    constructor(loans: Repository<Loan>, books: Repository<Book>);
    private validateDates;
    findAll(userId: number): Promise<{
        data: Loan[];
    }>;
    findOne(id: number, userId: number): Promise<{
        data: Loan;
    }>;
    create(dto: CreateLoanDto, userId: number): Promise<{
        message: string;
        data: Loan | null;
    }>;
    update(id: number, dto: UpdateLoanDto, userId: number): Promise<{
        message: string;
        data: Loan | null;
    }>;
    remove(id: number, userId: number): Promise<{
        message: string;
    }>;
}
