import { IsDateString, IsIn, IsInt, IsNotEmpty, IsOptional } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateLoanDto {
  @Type(() => Number)
  @IsInt({ message: 'ID buku harus berupa angka.' })
  book_id: number;

  @IsDateString({}, { message: 'Tanggal pinjam tidak valid.' })
  @IsNotEmpty({ message: 'Tanggal pinjam wajib diisi.' })
  tanggal_pinjam: string;

  @IsOptional()
  @IsDateString({}, { message: 'Tanggal kembali tidak valid.' })
  tanggal_kembali?: string;

  @IsOptional()
  @IsIn(['Dipinjam', 'Dikembalikan'], { message: 'Status harus Dipinjam atau Dikembalikan.' })
  status?: 'Dipinjam' | 'Dikembalikan';
}
