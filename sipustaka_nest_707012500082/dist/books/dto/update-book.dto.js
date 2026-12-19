var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { IsInt, IsOptional, IsString, Max, MaxLength, Min, MinLength } from 'class-validator';
import { Type } from 'class-transformer';
export class UpdateBookDto {
    judul;
    penulis;
    penerbit;
    tahun_terbit;
    stok;
    cover;
}
__decorate([
    IsOptional(),
    IsString({ message: 'Judul wajib diisi.' }),
    MinLength(1, { message: 'Judul wajib diisi.' }),
    MaxLength(150, { message: 'Judul maksimal 150 karakter.' }),
    __metadata("design:type", String)
], UpdateBookDto.prototype, "judul", void 0);
__decorate([
    IsOptional(),
    IsString({ message: 'Penulis wajib diisi.' }),
    MinLength(1, { message: 'Penulis wajib diisi.' }),
    MaxLength(100, { message: 'Penulis maksimal 100 karakter.' }),
    __metadata("design:type", String)
], UpdateBookDto.prototype, "penulis", void 0);
__decorate([
    IsOptional(),
    IsString({ message: 'Penerbit wajib diisi.' }),
    MinLength(1, { message: 'Penerbit wajib diisi.' }),
    MaxLength(100, { message: 'Penerbit maksimal 100 karakter.' }),
    __metadata("design:type", String)
], UpdateBookDto.prototype, "penerbit", void 0);
__decorate([
    IsOptional(),
    Type(() => Number),
    IsInt({ message: 'Tahun terbit harus berupa angka.' }),
    Min(1900, { message: 'Tahun terbit harus antara 1900 sampai tahun sekarang.' }),
    Max(new Date().getFullYear(), { message: 'Tahun terbit harus antara 1900 sampai tahun sekarang.' }),
    __metadata("design:type", Number)
], UpdateBookDto.prototype, "tahun_terbit", void 0);
__decorate([
    IsOptional(),
    Type(() => Number),
    IsInt({ message: 'Stok harus berupa angka.' }),
    Min(0, { message: 'Stok tidak boleh kurang dari 0.' }),
    __metadata("design:type", Number)
], UpdateBookDto.prototype, "stok", void 0);
__decorate([
    IsOptional(),
    __metadata("design:type", Object)
], UpdateBookDto.prototype, "cover", void 0);
//# sourceMappingURL=update-book.dto.js.map