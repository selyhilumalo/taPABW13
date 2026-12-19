import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import { Book } from '../../books/entities/book.entity.js';
import { User } from '../../users/entities/user.entity.js';

@Entity('loans')
export class Loan {
  @PrimaryGeneratedColumn() id: number;
  @Column({ name: 'book_id' }) book_id: number;
  @Column({ name: 'user_id' }) user_id: number;
  @Column({ type: 'date' }) tanggal_pinjam: string;
  @Column({ type: 'date', nullable: true }) tanggal_kembali: string | null;
  @Column({ type: 'enum', enum: ['Dipinjam', 'Dikembalikan'], default: 'Dipinjam' })
  status: 'Dipinjam' | 'Dikembalikan';
  @CreateDateColumn({ name: 'created_at' }) created_at: Date;
  @UpdateDateColumn({ name: 'updated_at' }) updated_at: Date;
  @ManyToOne(() => Book, { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'book_id' }) book: Book;
  @ManyToOne(() => User, { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'user_id' }) user: User;
}
