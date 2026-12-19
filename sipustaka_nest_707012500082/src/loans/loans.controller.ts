import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Put, Request, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';
import { CreateLoanDto } from './dto/create-loan.dto.js';
import { UpdateLoanDto } from './dto/update-loan.dto.js';
import { LoansService } from './loans.service.js';

@Controller('loans')
@UseGuards(JwtAuthGuard)
export class LoansController {
  constructor(private readonly loans: LoansService) {}

  @Get()
  findAll(@Request() request: any) {
    return this.loans.findAll(request.user.id);
  }

  @Post()
  create(@Body() dto: CreateLoanDto, @Request() request: any) {
    return this.loans.create(dto, request.user.id);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number, @Request() request: any) {
    return this.loans.findOne(id, request.user.id);
  }

  @Put(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateLoanDto, @Request() request: any) {
    return this.loans.update(id, dto, request.user.id);
  }

  @Patch(':id')
  patch(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateLoanDto, @Request() request: any) {
    return this.loans.update(id, dto, request.user.id);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number, @Request() request: any) {
    return this.loans.remove(id, request.user.id);
  }
}
