import { IsDateString, IsIn, IsInt, IsOptional } from 'class-validator';
import { Type } from 'class-transformer';

export class UpdateLoanDto {
  @IsOptional()
  @Type(() => Number)
  @IsInt({ message: 'ID buku harus berupa angka.' })
  book_id?: number;

  @IsOptional()
  @IsDateString({}, { message: 'Tanggal pinjam tidak valid.' })
  tanggal_pinjam?: string;

  @IsOptional()
  @IsDateString({}, { message: 'Tanggal kembali tidak valid.' })
  tanggal_kembali?: string;

  @IsOptional()
  @IsIn(['Dipinjam', 'Dikembalikan'], { message: 'Status harus Dipinjam atau Dikembalikan.' })
  status?: 'Dipinjam' | 'Dikembalikan';
}
