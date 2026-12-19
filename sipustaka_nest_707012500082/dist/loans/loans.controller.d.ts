import { CreateLoanDto } from './dto/create-loan.dto.js';
import { UpdateLoanDto } from './dto/update-loan.dto.js';
import { LoansService } from './loans.service.js';
export declare class LoansController {
    private readonly loans;
    constructor(loans: LoansService);
    findAll(request: any): Promise<{
        data: import("./entities/loan.entity.js").Loan[];
    }>;
    create(dto: CreateLoanDto, request: any): Promise<{
        message: string;
        data: import("./entities/loan.entity.js").Loan | null;
    }>;
    findOne(id: number, request: any): Promise<{
        data: import("./entities/loan.entity.js").Loan;
    }>;
    update(id: number, dto: UpdateLoanDto, request: any): Promise<{
        message: string;
        data: import("./entities/loan.entity.js").Loan | null;
    }>;
    patch(id: number, dto: UpdateLoanDto, request: any): Promise<{
        message: string;
        data: import("./entities/loan.entity.js").Loan | null;
    }>;
    remove(id: number, request: any): Promise<{
        message: string;
    }>;
}
