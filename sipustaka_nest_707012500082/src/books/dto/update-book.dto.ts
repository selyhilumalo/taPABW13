import { IsInt, IsOptional, IsString, Max, MaxLength, Min, MinLength } from 'class-validator';
import { Type } from 'class-transformer';

export class UpdateBookDto {
  @IsOptional()
  @IsString({ message: 'Judul wajib diisi.' })
  @MinLength(1, { message: 'Judul wajib diisi.' })
  @MaxLength(150, { message: 'Judul maksimal 150 karakter.' })
  judul?: string;

  @IsOptional()
  @IsString({ message: 'Penulis wajib diisi.' })
  @MinLength(1, { message: 'Penulis wajib diisi.' })
  @MaxLength(100, { message: 'Penulis maksimal 100 karakter.' })
  penulis?: string;

  @IsOptional()
  @IsString({ message: 'Penerbit wajib diisi.' })
  @MinLength(1, { message: 'Penerbit wajib diisi.' })
  @MaxLength(100, { message: 'Penerbit maksimal 100 karakter.' })
  penerbit?: string;

  @IsOptional()
  @Type(() => Number)
  @IsInt({ message: 'Tahun terbit harus berupa angka.' })
  @Min(1900, { message: 'Tahun terbit harus antara 1900 sampai tahun sekarang.' })
  @Max(new Date().getFullYear(), { message: 'Tahun terbit harus antara 1900 sampai tahun sekarang.' })
  tahun_terbit?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt({ message: 'Stok harus berupa angka.' })
  @Min(0, { message: 'Stok tidak boleh kurang dari 0.' })
  stok?: number;

  @IsOptional()
  cover?: unknown;
}
