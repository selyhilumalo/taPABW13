import { ForbiddenException, Injectable, NotFoundException, UnprocessableEntityException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Book } from '../books/entities/book.entity.js';
import { Loan } from './entities/loan.entity.js';
import { CreateLoanDto } from './dto/create-loan.dto.js';
import { UpdateLoanDto } from './dto/update-loan.dto.js';

@Injectable()
export class LoansService {
  constructor(
    @InjectRepository(Loan) private readonly loans: Repository<Loan>,
    @InjectRepository(Book) private readonly books: Repository<Book>,
  ) {}

  private validateDates(pinjam: string, kembali?: string | null) {
    if (kembali && kembali < pinjam) {
      throw new UnprocessableEntityException({
        message: 'Data yang diberikan tidak valid.',
        errors: { tanggal_kembali: ['Tanggal kembali tidak boleh sebelum tanggal pinjam.'] },
      });
    }
  }

  async findAll(userId: number) {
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

  async findOne(id: number, userId: number) {
    const loan = await this.loans.findOne({ where: { id }, relations: { book: true, user: true } });
    if (!loan) throw new NotFoundException({ message: 'Data tidak ditemukan.' });
    if (loan.user_id !== userId) {
      throw new ForbiddenException({ message: 'Anda hanya boleh melihat peminjaman milik sendiri.' });
    }
    return { data: loan };
  }

  async create(dto: CreateLoanDto, userId: number) {
    const book = await this.books.findOne({ where: { id: dto.book_id } });
    if (!book) throw new UnprocessableEntityException({ message: 'Data yang diberikan tidak valid.', errors: { book_id: ['Buku tidak ditemukan.'] } });
    if (book.stok < 1) throw new UnprocessableEntityException({ message: 'Data yang diberikan tidak valid.', errors: { book_id: ['Stok buku tidak tersedia.'] } });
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

  async update(id: number, dto: UpdateLoanDto, userId: number) {
    const loan = await this.loans.findOne({ where: { id }, relations: { book: true, user: true } });
    if (!loan) throw new NotFoundException({ message: 'Data tidak ditemukan.' });
    if (loan.user_id !== userId) {
      throw new ForbiddenException({ message: 'Anda hanya boleh mengubah peminjaman milik sendiri.' });
    }
    if (dto.book_id) {
      const book = await this.books.findOne({ where: { id: dto.book_id } });
      if (!book) throw new UnprocessableEntityException({ message: 'Data yang diberikan tidak valid.', errors: { book_id: ['Buku tidak ditemukan.'] } });
    }
    const pinjam = dto.tanggal_pinjam ?? loan.tanggal_pinjam;
    const kembali = dto.tanggal_kembali !== undefined ? dto.tanggal_kembali : loan.tanggal_kembali;
    this.validateDates(pinjam, kembali);
    Object.assign(loan, dto);
    await this.loans.save(loan);
    return { message: 'Peminjaman berhasil diperbarui.', data: await this.loans.findOne({ where: { id }, relations: { book: true, user: true } }) };
  }

  async remove(id: number, userId: number) {
    const loan = await this.loans.findOne({ where: { id } });
    if (!loan) throw new NotFoundException({ message: 'Data tidak ditemukan.' });
    if (loan.user_id !== userId) {
      throw new ForbiddenException({ message: 'Anda hanya boleh menghapus peminjaman milik sendiri.' });
    }
    await this.loans.remove(loan);
    return { message: 'Peminjaman berhasil dihapus.' };
  }
}
