import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ILike, Repository } from 'typeorm';
import { unlink } from 'fs/promises';
import { existsSync } from 'fs';
import { join } from 'path';
import { Book } from './entities/book.entity.js';
import { Loan } from '../loans/entities/loan.entity.js';
import { CreateBookDto } from './dto/create-book.dto.js';
import { UpdateBookDto } from './dto/update-book.dto.js';

@Injectable()
export class BooksService {
  constructor(
    @InjectRepository(Book) private readonly books: Repository<Book>,
    @InjectRepository(Loan) private readonly loans: Repository<Loan>,
  ) {}

  private withCoverUrl(book: Book, request: any) {
    const host = request?.headers?.host ?? '127.0.0.1:8000';
    const protocol = request?.protocol ?? 'http';
    const result = { ...book } as Book;
    result.cover_url = book.cover ? `${protocol}://${host}/api/books/${book.id}/cover` : null;
    delete (result as any).cover;
    return result;
  }

  async findAll(q: string | undefined, request: any) {
    let query = this.books.createQueryBuilder('book').orderBy('book.id', 'ASC');
    if (q?.trim()) {
      const term = `%${q.trim()}%`;
      query = query.where('book.judul LIKE :term OR book.penulis LIKE :term OR book.penerbit LIKE :term', { term });
    }
    const books = await query.getMany();
    return { data: books.map((book) => this.withCoverUrl(book, request)) };
  }

  async findOne(id: number, request: any) {
    const book = await this.books.findOne({ where: { id } });
    if (!book) throw new NotFoundException({ message: 'Data tidak ditemukan.' });
    return { data: this.withCoverUrl(book, request) };
  }

  async create(dto: CreateBookDto, cover: Express.Multer.File | undefined, request: any) {
    const book = this.books.create({ ...dto, cover: cover ? cover.path : null } as Partial<Book>);
    await this.books.save(book);
    return { message: 'Buku berhasil ditambahkan.', data: this.withCoverUrl(book, request) };
  }

  async update(id: number, dto: UpdateBookDto, cover: Express.Multer.File | undefined, request: any) {
    const book = await this.books.findOne({ where: { id } });
    if (!book) throw new NotFoundException({ message: 'Data tidak ditemukan.' });
    const oldCover = book.cover;
    Object.assign(book, dto);
    if (cover) book.cover = cover.path;
    await this.books.save(book);
    if (cover) await this.deleteCoverFile(oldCover);
    return { message: 'Buku berhasil diperbarui.', data: this.withCoverUrl(book, request) };
  }

  async remove(id: number) {
    const book = await this.books.findOne({ where: { id } });
    if (!book) throw new NotFoundException({ message: 'Data tidak ditemukan.' });
    const loanCount = await this.loans.count({ where: { book_id: id } });
    if (loanCount > 0) {
      throw new ConflictException({ message: 'Data tidak dapat dihapus karena masih memiliki peminjaman.' });
    }
    await this.deleteCoverFile(book.cover);
    await this.books.remove(book);
    return { message: 'Buku berhasil dihapus.' };
  }

  async cover(id: number) {
    const book = await this.books.findOne({ where: { id } });
    if (!book) throw new NotFoundException({ message: 'Data tidak ditemukan.' });
    if (!book.cover || !existsSync(book.cover)) {
      throw new NotFoundException({ message: 'Sampul tidak ditemukan.' });
    }
    return book.cover;
  }

  private async deleteCoverFile(path: string | null) {
    if (path && existsSync(path)) await unlink(path);
  }
}
