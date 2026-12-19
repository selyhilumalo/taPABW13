import { Book } from '../../books/entities/book.entity.js';
import { User } from '../../users/entities/user.entity.js';
export declare class Loan {
    id: number;
    book_id: number;
    user_id: number;
    tanggal_pinjam: string;
    tanggal_kembali: string | null;
    status: 'Dipinjam' | 'Dikembalikan';
    created_at: Date;
    updated_at: Date;
    book: Book;
    user: User;
}
