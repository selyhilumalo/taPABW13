var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { IsDateString, IsIn, IsInt, IsOptional } from 'class-validator';
import { Type } from 'class-transformer';
export class UpdateLoanDto {
    book_id;
    tanggal_pinjam;
    tanggal_kembali;
    status;
}
__decorate([
    IsOptional(),
    Type(() => Number),
    IsInt({ message: 'ID buku harus berupa angka.' }),
    __metadata("design:type", Number)
], UpdateLoanDto.prototype, "book_id", void 0);
__decorate([
    IsOptional(),
    IsDateString({}, { message: 'Tanggal pinjam tidak valid.' }),
    __metadata("design:type", String)
], UpdateLoanDto.prototype, "tanggal_pinjam", void 0);
__decorate([
    IsOptional(),
    IsDateString({}, { message: 'Tanggal kembali tidak valid.' }),
    __metadata("design:type", String)
], UpdateLoanDto.prototype, "tanggal_kembali", void 0);
__decorate([
    IsOptional(),
    IsIn(['Dipinjam', 'Dikembalikan'], { message: 'Status harus Dipinjam atau Dikembalikan.' }),
    __metadata("design:type", String)
], UpdateLoanDto.prototype, "status", void 0);
//# sourceMappingURL=update-loan.dto.js.map