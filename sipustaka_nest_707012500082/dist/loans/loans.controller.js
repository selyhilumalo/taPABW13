var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Put, Request, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';
import { CreateLoanDto } from './dto/create-loan.dto.js';
import { UpdateLoanDto } from './dto/update-loan.dto.js';
import { LoansService } from './loans.service.js';
let LoansController = class LoansController {
    loans;
    constructor(loans) {
        this.loans = loans;
    }
    findAll(request) {
        return this.loans.findAll(request.user.id);
    }
    create(dto, request) {
        return this.loans.create(dto, request.user.id);
    }
    findOne(id, request) {
        return this.loans.findOne(id, request.user.id);
    }
    update(id, dto, request) {
        return this.loans.update(id, dto, request.user.id);
    }
    patch(id, dto, request) {
        return this.loans.update(id, dto, request.user.id);
    }
    remove(id, request) {
        return this.loans.remove(id, request.user.id);
    }
};
__decorate([
    Get(),
    __param(0, Request()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], LoansController.prototype, "findAll", null);
__decorate([
    Post(),
    __param(0, Body()),
    __param(1, Request()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CreateLoanDto, Object]),
    __metadata("design:returntype", void 0)
], LoansController.prototype, "create", null);
__decorate([
    Get(':id'),
    __param(0, Param('id', ParseIntPipe)),
    __param(1, Request()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object]),
    __metadata("design:returntype", void 0)
], LoansController.prototype, "findOne", null);
__decorate([
    Put(':id'),
    __param(0, Param('id', ParseIntPipe)),
    __param(1, Body()),
    __param(2, Request()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, UpdateLoanDto, Object]),
    __metadata("design:returntype", void 0)
], LoansController.prototype, "update", null);
__decorate([
    Patch(':id'),
    __param(0, Param('id', ParseIntPipe)),
    __param(1, Body()),
    __param(2, Request()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, UpdateLoanDto, Object]),
    __metadata("design:returntype", void 0)
], LoansController.prototype, "patch", null);
__decorate([
    Delete(':id'),
    __param(0, Param('id', ParseIntPipe)),
    __param(1, Request()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object]),
    __metadata("design:returntype", void 0)
], LoansController.prototype, "remove", null);
LoansController = __decorate([
    Controller('loans'),
    UseGuards(JwtAuthGuard),
    __metadata("design:paramtypes", [LoansService])
], LoansController);
export { LoansController };
//# sourceMappingURL=loans.controller.js.map